package com.inspaura.repository;

import com.inspaura.model.UserSavedImage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserSavedImageRepository extends JpaRepository<UserSavedImage, String> {

    boolean existsByUserIdAndImageId(String userId, String imageId);

    Optional<UserSavedImage> findByUserIdAndImageId(String userId, String imageId);

    @Query("SELECT usi FROM UserSavedImage usi WHERE usi.user.id = :userId ORDER BY usi.savedAt DESC")
    Page<UserSavedImage> findByUserId(@Param("userId") String userId, Pageable pageable);
}
