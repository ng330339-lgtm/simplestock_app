class Product {
  final int? id;
  final String name;
  final String description;
  final double price;
  final int quantity;
  final String currency;

  Product({
    this.id,
    required this.name,
    required this.description,
    required this.price,
    required this.quantity,
    required this.currency,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    double parsePrice(dynamic value) {
      if (value is num) return value.toDouble();
      if (value is String) return double.tryParse(value) ?? 0.0;
      return 0.0;
    }

    int parseQuantity(dynamic value) {
      if (value is int) return value;
      if (value is num) return value.toInt();
      if (value is String) return int.tryParse(value) ?? 0;
      return 0;
    }

    return Product(
      id: json['id'] as int?,
      name: json['name'] as String,
      description: json['description'] as String? ?? '',
      price: parsePrice(json['price']),
      quantity: parseQuantity(json['quantity']),
      currency: (json['currency'] as String?)?.toUpperCase() ?? 'USD',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'description': description,
      'price': price,
      'quantity': quantity,
      'currency': currency,
    };
  }
}
