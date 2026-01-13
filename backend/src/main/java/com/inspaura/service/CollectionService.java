package com.inspaura.service;

import com.inspaura.model.Collection;
import com.inspaura.model.InspoImage;
import com.inspaura.model.User;
import com.inspaura.repository.CollectionRepository;
import com.inspaura.repository.ImageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class CollectionService {

    private final CollectionRepository collectionRepository;
    private final ImageRepository imageRepository;
    private final UserService userService;

    public List<Collection> getAllCollections() {
        log.debug("Fetching all collections for current user");
        User currentUser = userService.getCurrentUser();
        return collectionRepository.findByUserOrderByUpdatedAtDesc(currentUser);
    }

    public Optional<Collection> getCollectionById(String id) {
        log.debug("Fetching collection by id: {}", id);
        return collectionRepository.findById(id);
    }

    @Transactional
    public Collection createCollection(String name, String description) {
        log.debug("Creating collection: {}", name);
        User currentUser = userService.getCurrentUser();
        Collection collection = new Collection();
        collection.setName(name);
        collection.setDescription(description);
        collection.setUser(currentUser);
        return collectionRepository.save(collection);
    }

    @Transactional
    public void addImageToCollection(String collectionId, String imageId) {
        log.debug("Adding image {} to collection {}", imageId, collectionId);
        Collection collection = collectionRepository.findById(collectionId)
            .orElseThrow(() -> new RuntimeException("Collection not found"));
        InspoImage image = imageRepository.findById(imageId)
            .orElseThrow(() -> new RuntimeException("Image not found"));

        if (!collection.getImages().contains(image)) {
            collection.getImages().add(image);
            collectionRepository.save(collection);
        }
    }

    @Transactional
    public void removeImageFromCollection(String collectionId, String imageId) {
        log.debug("Removing image {} from collection {}", imageId, collectionId);
        Collection collection = collectionRepository.findById(collectionId)
            .orElseThrow(() -> new RuntimeException("Collection not found"));

        collection.getImages().removeIf(image -> image.getId().equals(imageId));
        collectionRepository.save(collection);
    }

    @Transactional
    public void deleteCollection(String id) {
        log.debug("Deleting collection: {}", id);
        collectionRepository.deleteById(id);
    }
}
