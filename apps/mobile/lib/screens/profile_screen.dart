import 'package:flutter/material.dart';
import 'package:sundry/config.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final email = supabaseConfigured ? Supabase.instance.client.auth.currentUser?.email : null;
    return Scaffold(
      appBar: AppBar(title: const Text('You')),
      body: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          Text(email ?? ''),
          const SizedBox(height: 12),
          const Text('Sundry is the list. The till is still the till.'),
          const SizedBox(height: 24),
          OutlinedButton(
            onPressed: supabaseConfigured ? () => Supabase.instance.client.auth.signOut() : null,
            child: const Text('Sign out'),
          ),
        ],
      ),
    );
  }
}
