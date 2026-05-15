package com.mavision.monitronix;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * Monitronix Backend — SRE Platform API
 * Mavi Solution Pvt. Ltd.
 */
@SpringBootApplication
@EnableScheduling
public class MonitronixApplication {
    public static void main(String[] args) {
        SpringApplication.run(MonitronixApplication.class, args);
    }
}
