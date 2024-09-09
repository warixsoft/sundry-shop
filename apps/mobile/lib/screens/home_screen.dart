import 'package:flutter/material.dart';
import 'package:sundry/config.dart';
import 'package:sundry/money.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  List<Map<String, dynamic>> rows = [];
  bool loading = true;

  @override
  void initState() {
    super.initState();
    load();
  }

  Future<void> load() async {
    if (!supabaseConfigured) { setState(() => loading = false); return; }
    final data = await Supabase.instance.client.from('products').select().order('name');
    setState(() { rows = List<Map<String, dynamic>>.from(data); loading = false; });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('On the shelf')),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : rows.isEmpty
              ? const Center(child: Text('Shelf is empty.'))
              : ListView(
                  children: [
                    for (final r in rows)
                      ListTile(
                        title: Text(r['name'] as String),
                        subtitle: Text('${r['category']} · ${formatCents(r['price_cents'] as int)}${r['in_stock'] == true ? '' : ' · gone'}'),
                      ),
                  ],
                ),
    );
  }
}
