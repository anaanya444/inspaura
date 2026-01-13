package com.inspaura.repository;

import com.inspaura.model.InspoImage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ImageRepository extends JpaRepository<InspoImage, String> {

    Page<InspoImage> findAllByOrderByCreatedAtDesc(Pageable pageable);

    @Query("SELECT i FROM InspoImage i WHERE " +
           "LOWER(i.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(i.description) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<InspoImage> searchByTitleOrDescription(@Param("query") String query, Pageable pageable);

    @Query("SELECT i FROM InspoImage i JOIN i.tags t WHERE LOWER(t) IN :tags")
    Page<InspoImage> findByTagsIn(@Param("tags") List<String> tags, Pageable pageable);

    @Query("SELECT DISTINCT i FROM InspoImage i LEFT JOIN i.tags t WHERE " +
           "(LOWER(i.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(i.description) LIKE LOWER(CONCAT('%', :query, '%'))) " +
           "AND (COALESCE(:tags, NULL) IS NULL OR LOWER(t) IN :tags)")
    Page<InspoImage> searchByQueryAndTags(@Param("query") String query,
                                           @Param("tags") List<String> tags,
                                           Pageable pageable);

    @Query("SELECT DISTINCT t FROM InspoImage i JOIN i.tags t ORDER BY t")
    List<String> findAllUniqueTags();

    List<InspoImage> findTop20ByOrderByRelevanceScoreDesc();
}
