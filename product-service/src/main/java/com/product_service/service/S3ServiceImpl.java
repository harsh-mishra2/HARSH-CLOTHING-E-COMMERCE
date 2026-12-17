
package com.product_service.service;

import com.product_service.entity.Brand;
import com.product_service.entity.Image;
import com.product_service.repository.BrandRepository;
import com.product_service.repository.ImageRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;

import java.io.IOException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

@Service
public class S3ServiceImpl implements S3Service {

    private final S3Client s3Client;
    private final BrandRepository brandRepository;
    private final ImageRepository imageRepository;

    @Value("${aws.s3.bucket}")
    private String bucketName;

    @Value("${aws.region}")
    private String region;

    public S3ServiceImpl(
            S3Client s3Client,
            BrandRepository brandRepository,
            ImageRepository imageRepository) {
        this.s3Client = s3Client;
        this.brandRepository = brandRepository;
        this.imageRepository = imageRepository;
    }

    // Extract S3 object key safely from existing URL
    private String extractFileName(String imageUrl) {

        try {
            String path = java.net.URI.create(
                    imageUrl.replace(" ", "%20")
            ).getRawPath();

            return URLDecoder.decode(
                    path.substring(1),
                    StandardCharsets.UTF_8
            );

        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to extract S3 image filename", e
            );
        }
    }

    @Override
    public String uploadFile(MultipartFile file, int brandId)
            throws IOException {

        Brand brand = brandRepository.findById(brandId)
                .orElseThrow(() ->
                        new RuntimeException("Brand not found with id : " + brandId));

        String fileName = UUID.randomUUID()
                + "_" + file.getOriginalFilename();

        PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(fileName)
                .contentType(file.getContentType())
                .build();

        s3Client.putObject(
                putObjectRequest,
                RequestBody.fromBytes(file.getBytes())
        );

        String imageUrl = String.format(
                "https://%s.s3.%s.amazonaws.com/%s",
                bucketName,
                region,
                fileName.replace(" ", "%20")
        );

        Image image = new Image();
        image.setBrand(brand);
        image.setUrl(imageUrl);

        imageRepository.save(image);

        return imageUrl;
    }

    @Override
    public void deleteImage(int imageId, int brandId) {

        Image image = imageRepository.findById(imageId)
                .orElseThrow(() ->
                        new RuntimeException("Image not found"));

        if (!image.getBrand().getId().equals(brandId)) {
            throw new RuntimeException(
                    "Image does not belong to this brand");
        }

        String fileName = extractFileName(image.getUrl());

        DeleteObjectRequest deleteRequest =
                DeleteObjectRequest.builder()
                        .bucket(bucketName)
                        .key(fileName)
                        .build();

        s3Client.deleteObject(deleteRequest);

        imageRepository.delete(image);
    }

    @Override
    public String replaceImage(
            MultipartFile file,
            int brandId,
            int imageId) throws IOException {

        Image image = imageRepository.findById(imageId)
                .orElseThrow(() ->
                        new RuntimeException("Image not found"));

        if (!image.getBrand().getId().equals(brandId)) {
            throw new RuntimeException(
                    "Image does not belong to this brand");
        }

        // Extract old S3 object key safely
        String oldFileName = extractFileName(image.getUrl());

        // Generate new filename
        String newFileName = UUID.randomUUID()
                + "_" + file.getOriginalFilename();

        // Upload new image
        PutObjectRequest request = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(newFileName)
                .contentType(file.getContentType())
                .build();

        s3Client.putObject(
                request,
                RequestBody.fromBytes(file.getBytes())
        );

        String newImageUrl = String.format(
                "https://%s.s3.%s.amazonaws.com/%s",
                bucketName,
                region,
                newFileName.replace(" ", "%20")
        );

        // Update database URL
        image.setUrl(newImageUrl);
        imageRepository.save(image);

        // Delete old S3 image
        s3Client.deleteObject(
                DeleteObjectRequest.builder()
                        .bucket(bucketName)
                        .key(oldFileName)
                        .build()
        );

        return newImageUrl;
    }
}
