package com.example.ecommerce.service;

import com.example.ecommerce.model.Product;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<Product> getAll() {
        return repository.findAll();
    }

    public Product save(Product product) {
        return repository.save(product);
    }

    public List<Product> search(String q) {
        if (q == null || q.isBlank())
            return repository.findAll();
        return repository.findByNameContainingIgnoreCase(q);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
