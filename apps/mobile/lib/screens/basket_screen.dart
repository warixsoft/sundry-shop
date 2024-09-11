import 'package:flutter/material.dart';
import 'package:sundry/config.dart';
import 'package:sundry/money.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class BasketScreen extends StatefulWidget {
  const BasketScreen({super.key});
  @override
  State<BasketScreen> createState() => _BasketScreenState();
}

class _BasketScreenState extends State<BasketScreen> {
  List<Map<String, dynamic>> products = [];
  String? product;
  String? message;

  @override
  void initState() {
    super.initState();
    load();
  }

  Future<void> load() async {
    if (!supabaseConfigured) return;
    final d = await Supabase.instance.client.from('products').select().eq('in_stock', true);
    setState(() {
      products = List<Map<String, dynamic>>.from(d);
      product = products.isNotEmpty ? products.first['id'] as String : null;
    });
  }

  Future<void> submit() async {
    if (product == null) return;
    try {
      await Supabase.instance.client.rpc('place_order', params: {
        'product': product,
        'qty': 1,
      });
      setState(() => message = 'Placed. We will bag it.');
    } catch (e) {
      setState(() => message = e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Basket')),
      body: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          DropdownButtonFormField<String>(
            value: product,
            items: products.map((d) => DropdownMenuItem(
              value: d['id'] as String,
              child: Text('${d['name']} · ${formatCents(d['price_cents'] as int)}'),
            )).toList(),
            onChanged: (v) => setState(() => product = v),
            decoration: const InputDecoration(labelText: 'From the shelf'),
          ),
          const SizedBox(height: 16),
          FilledButton(onPressed: submit, child: const Text('Place one')),
          if (message != null) Padding(padding: const EdgeInsets.only(top: 12), child: Text(message!)),
        ],
      ),
    );
  }
}
