package com.example.demo.controller;
import java.util.List;
import com.example.demo.config.SupabaseConfig;
import com.example.demo.model.ContactMessage;
import com.example.demo.model.Project;
import com.example.demo.service.GitHubService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class IndexController {

    @Autowired
    private GitHubService gitHubService;

    @Autowired
    private SupabaseConfig supabaseConfig;

    @Autowired
    private RestTemplate restTemplate;

    @GetMapping("/")
    public String index(Model model, @RequestParam(required = false) String section) {
        // Always add contactMessage to model
        if (!model.containsAttribute("contactMessage")) {
            model.addAttribute("contactMessage", new ContactMessage());
        }

        List<Project> projects = gitHubService.getRepositories("Vinayaka007");
        model.addAttribute("projects", projects);

        if (section != null) {
            model.addAttribute("scrollTo", section);
        }

        return "index";
    }

    @PostMapping("/submitContact")
    public String handleContactForm(
            @ModelAttribute ContactMessage contactMessage,
            RedirectAttributes redirectAttributes) {

        // Basic validation
        if (contactMessage.getName() == null || contactMessage.getName().trim().isEmpty() ||
                contactMessage.getEmail() == null || contactMessage.getEmail().trim().isEmpty() ||
                contactMessage.getMessage() == null || contactMessage.getMessage().trim().isEmpty()) {
            redirectAttributes.addFlashAttribute("error", "All fields are required");
            redirectAttributes.addFlashAttribute("contactMessage", contactMessage);
            return "redirect:/#contact";
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("apikey", supabaseConfig.getApiKey());
            headers.set("Authorization", "Bearer " + supabaseConfig.getApiKey());

            ResponseEntity<String> response = restTemplate.postForEntity(
                    supabaseConfig.getApiUrl(),
                    new HttpEntity<>(contactMessage, headers),
                    String.class
            );

            if (response.getStatusCode().is2xxSuccessful()) {
                redirectAttributes.addFlashAttribute("success", "Message sent successfully!");
            } else {
                redirectAttributes.addFlashAttribute("error", "Failed to send message");
            }
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("error", "Error sending message: " + e.getMessage());
        }

        return "redirect:/#contact";
    }
}