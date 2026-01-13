package com.inspaura.repository;

import com.inspaura.model.Collection;
import com.inspaura.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CollectionRepository extends JpaRepository<Collection, String> {
    List<Collection> findAllByOrderByUpdatedAtDesc();
    List<Collection> findByUserOrderByUpdatedAtDesc(User user);
}
