package com.inspaura.dto;

import lombok.Data;

import java.util.List;

@Data
public class SearchRequest {
    private String query;
    private List<String> tags;
    private String orientation;
    private String color;
}
