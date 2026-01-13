package com.inspaura.controller;

import com.inspaura.model.Collection;
import com.inspaura.service.CollectionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/collections")
@RequiredArgsConstructor
@Slf4j
public class CollectionController {

    private final CollectionService collectionService;

    @GetMapping
    public ResponseEntity<List<Collection>> getAllCollections() {
        log.info("GET /collections");
        List<Collection> collections = collectionService.getAllCollections();
        return ResponseEntity.ok(collections);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Collection> getCollectionById(@PathVariable String id) {
        log.info("GET /collections/{}", id);
        return collectionService.getCollectionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Collection> createCollection(@RequestBody Map<String, String> request) {
        log.info("POST /collections - name: {}", request.get("name"));
        String name = request.get("name");
        String description = request.get("description");
        Collection collection = collectionService.createCollection(name, description);
        return ResponseEntity.status(HttpStatus.CREATED).body(collection);
    }

    @PostMapping("/{collectionId}/images/{imageId}")
    public ResponseEntity<Void> addImageToCollection(
            @PathVariable String collectionId,
            @PathVariable String imageId) {
        log.info("POST /collections/{}/images/{}", collectionId, imageId);
        collectionService.addImageToCollection(collectionId, imageId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{collectionId}/images/{imageId}")
    public ResponseEntity<Void> removeImageFromCollection(
            @PathVariable String collectionId,
            @PathVariable String imageId) {
        log.info("DELETE /collections/{}/images/{}", collectionId, imageId);
        collectionService.removeImageFromCollection(collectionId, imageId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCollection(@PathVariable String id) {
        log.info("DELETE /collections/{}", id);
        collectionService.deleteCollection(id);
        return ResponseEntity.noContent().build();
    }
}
