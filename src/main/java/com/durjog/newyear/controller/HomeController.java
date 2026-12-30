
package com.durjog.newyear.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/letter")
    public String letter() {
        return "letter";
    }

    @GetMapping("/finale")
    public String finale() {
        return "finale";
    }
}
