package com.example.demo.service;

import com.example.demo.model.Project;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;
import java.util.Objects;

@Service
public class GitHubService {

    private final RestTemplate restTemplate;

    @Value("${github.token}")
    private String githubToken;

    public GitHubService(RestTemplateBuilder builder) {
        this.restTemplate = builder.build();
    }

    public List<Project> getRepositories(String username) {
        String url = "https://api.github.com/users/" + username + "/repos";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + githubToken); //
        HttpEntity<String> entity = new HttpEntity<>(headers);

        ResponseEntity<Project[]> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                Project[].class
        );

        return Arrays.asList(Objects.requireNonNull(response.getBody()));
    }
}
