package com.inspaura.service;

import com.inspaura.dto.SearchRequest;
import com.inspaura.model.InspoImage;
import com.inspaura.repository.ImageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ImageService {

    private final ImageRepository imageRepository;

    @Cacheable(value = "images", key = "#page + '-' + #size")
    public Page<InspoImage> getAllImages(int page, int size) {
        log.debug("Fetching images - page: {}, size: {}", page, size);
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return imageRepository.findAllByOrderByCreatedAtDesc(pageable);
    }

    public Page<InspoImage> searchImages(SearchRequest request, int page, int size) {
        log.debug("Searching images with request: {}", request);
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));

        boolean hasQuery = request.getQuery() != null && !request.getQuery().isEmpty();
        boolean hasTags = request.getTags() != null && !request.getTags().isEmpty();

        // Combined search: both query and tags
        if (hasQuery && hasTags) {
            List<String> lowerCaseTags = request.getTags().stream()
                .map(String::toLowerCase)
                .toList();
            return imageRepository.searchByQueryAndTags(request.getQuery(), lowerCaseTags, pageable);
        }

        // Tag-only search
        if (hasTags) {
            List<String> lowerCaseTags = request.getTags().stream()
                .map(String::toLowerCase)
                .toList();
            return imageRepository.findByTagsIn(lowerCaseTags, pageable);
        }

        // Text-only search
        if (hasQuery) {
            return imageRepository.searchByTitleOrDescription(request.getQuery(), pageable);
        }

        // No filters - return all
        return getAllImages(page, size);
    }

    public Optional<InspoImage> getImageById(String id) {
        log.debug("Fetching image by id: {}", id);
        return imageRepository.findById(id);
    }

    @Transactional
    public InspoImage saveImage(InspoImage image) {
        log.debug("Saving image: {}", image.getTitle());
        return imageRepository.save(image);
    }

    @Transactional
    public void incrementSaveCount(String imageId) {
        log.debug("Incrementing save count for image: {}", imageId);
        imageRepository.findById(imageId).ifPresent(image -> {
            image.setSavedCount(image.getSavedCount() + 1);
            imageRepository.save(image);
        });
    }

    @Transactional
    public void decrementSaveCount(String imageId) {
        log.debug("Decrementing save count for image: {}", imageId);
        imageRepository.findById(imageId).ifPresent(image -> {
            image.setSavedCount(Math.max(0, image.getSavedCount() - 1));
            imageRepository.save(image);
        });
    }

    @Transactional
    public void deleteImage(String id) {
        log.debug("Deleting image: {}", id);
        imageRepository.deleteById(id);
    }

    public List<InspoImage> getTopImages() {
        return imageRepository.findTop20ByOrderByRelevanceScoreDesc();
    }

    public List<String> getAllUniqueTags() {
        log.debug("Fetching all unique tags");
        return imageRepository.findAllUniqueTags();
    }
}
