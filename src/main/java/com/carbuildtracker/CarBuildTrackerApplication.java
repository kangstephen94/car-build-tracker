package com.carbuildtracker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class CarBuildTrackerApplication {

	public static void main(String[] args) {
		SpringApplication.run(CarBuildTrackerApplication.class, args);
	}
}