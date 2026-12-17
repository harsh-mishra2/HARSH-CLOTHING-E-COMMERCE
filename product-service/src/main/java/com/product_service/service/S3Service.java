package com.product_service.service;

import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

public interface S3Service {

    String uploadFile(MultipartFile file, int brandId) throws IOException;

    void deleteImage(int imageId, int brandId);
    String replaceImage(MultipartFile file, int brandId, int imageId)
            throws IOException;
}