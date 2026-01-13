package com.inspaura.controller;

import com.inspaura.dto.SearchRequest;
import com.inspaura.model.InspoImage;
import com.inspaura.service.ImageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/images")
@RequiredArgsConstructor
@Slf4j
public class ImageController {

    private final ImageService imageService;

    @GetMapping
    public ResponseEntity<Page<InspoImage>> getAllImages(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        log.info("GET /images - page: {}, size: {}", page, size);
        Page<InspoImage> images = imageService.getAllImages(page, size);
        return ResponseEntity.ok(images);
    }

    @PostMapping("/search")
    public ResponseEntity<Page<InspoImage>> searchImages(
            @RequestBody SearchRequest request,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        log.info("POST /images/search - request: {}, page: {}, size: {}", request, page, size);
        Page<InspoImage> images = imageService.searchImages(request, page, size);
        return ResponseEntity.ok(images);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InspoImage> getImageById(@PathVariable String id) {
        log.info("GET /images/{}", id);
        return imageService.getImageById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<InspoImage> createImage(@RequestBody InspoImage image) {
        log.info("POST /images - title: {}", image.getTitle());
        InspoImage savedImage = imageService.saveImage(image);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedImage);
    }

    @PostMapping("/{id}/save")
    public ResponseEntity<Void> saveImage(@PathVariable String id) {
        log.info("POST /images/{}/save", id);
        imageService.incrementSaveCount(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}/save")
    public ResponseEntity<Void> unsaveImage(@PathVariable String id) {
        log.info("DELETE /images/{}/save", id);
        imageService.decrementSaveCount(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/top")
    public ResponseEntity<List<InspoImage>> getTopImages() {
        log.info("GET /images/top");
        List<InspoImage> images = imageService.getTopImages();
        return ResponseEntity.ok(images);
    }

    @GetMapping("/tags")
    public ResponseEntity<List<String>> getAllTags() {
        log.info("GET /images/tags");
        List<String> tags = imageService.getAllUniqueTags();
        return ResponseEntity.ok(tags);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteImage(@PathVariable String id) {
        log.info("DELETE /images/{}", id);
        imageService.deleteImage(id);
        return ResponseEntity.noContent().build();
    }
}
