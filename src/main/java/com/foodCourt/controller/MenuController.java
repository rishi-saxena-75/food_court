package com.foodCourt.controller;

import com.foodCourt.entity.MenuItem;
import com.foodCourt.repository.MenuRepository;
import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
//import org.springframework.web.multipart.MultipartFile;
//
//import java.io.File;
//import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin("*")
public class MenuController {

    @Autowired
    private MenuRepository menuRepository;

    // ye post mapping image handle nhi kr paawgi to muje image ke loye nyi bnani pdegi
    @PostMapping
    public MenuItem addMenuItem(
            @RequestBody MenuItem item
    ){
        return menuRepository.save(item);

    }



    @GetMapping
    public List<MenuItem> getAllMenu() {

        return menuRepository.findAll();
    }





}
