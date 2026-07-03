import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import '../models/product.model.dart';

class ProductService {
  String get _baseUrl {
    final host = kIsWeb ? 'localhost' : '10.0.2.2';
    return 'http://$host:3000/api/products';
  }

  Future<List<Product>> fetchProducts(String token) async {
    final response = await http.get(
      Uri.parse(_baseUrl),
      headers: {'Authorization': 'Bearer $token'},
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body) as List;
      return data.map((item) => Product.fromJson(item)).toList();
    }

    final body = jsonDecode(response.body);
    throw Exception(body['message'] ?? 'Unable to load products.');
  }

  Future<Product> addProduct(String token, Product product) async {
    final response = await http.post(
      Uri.parse(_baseUrl),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
      body: jsonEncode(product.toJson()),
    );

    if (response.statusCode == 201) {
      return Product.fromJson(jsonDecode(response.body));
    }

    final body = jsonDecode(response.body);
    throw Exception(body['message'] ?? 'Unable to add product.');
  }

  Future<Product> updateProduct(String token, int id, Product product) async {
    final response = await http.put(
      Uri.parse('$_baseUrl/$id'),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
      body: jsonEncode(product.toJson()),
    );

    if (response.statusCode == 200) {
      return Product.fromJson(jsonDecode(response.body));
    }

    final body = jsonDecode(response.body);
    throw Exception(body['message'] ?? 'Unable to update product.');
  }

  Future<void> deleteProduct(String token, int id) async {
    final response = await http.delete(
      Uri.parse('$_baseUrl/$id'),
      headers: {'Authorization': 'Bearer $token'},
    );

    if (response.statusCode != 204) {
      final body = jsonDecode(response.body);
      throw Exception(body['message'] ?? 'Unable to delete product.');
    }
  }
}
