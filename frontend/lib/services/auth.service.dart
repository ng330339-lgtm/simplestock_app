import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

class AuthService {
  String get _baseUrl {
    final host = kIsWeb ? 'localhost' : '10.0.2.2';
    return 'http://$host:3000/api/auth';
  }

  Future<String> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$_baseUrl/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'email': email, 'password': password}),
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return data['token'];
    }

    final body = jsonDecode(response.body);
    throw Exception(body['message'] ?? 'Unable to login.');
  }
}
