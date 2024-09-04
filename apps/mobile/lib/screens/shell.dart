import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:sundry/theme.dart';

class AppShell extends StatelessWidget {
  const AppShell({super.key, required this.navigationShell});
  final StatefulNavigationShell navigationShell;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: navigationShell,
      bottomNavigationBar: NavigationBar(
        backgroundColor: cream,
        indicatorColor: paprika.withOpacity(0.12),
        selectedIndex: navigationShell.currentIndex,
        onDestinationSelected: navigationShell.goBranch,
        destinations: const [
          NavigationDestination(icon: Icon(Icons.storefront_outlined), label: 'Shelf'),
          NavigationDestination(icon: Icon(Icons.shopping_bag_outlined), label: 'Basket'),
          NavigationDestination(icon: Icon(Icons.person_outline), label: 'You'),
        ],
      ),
    );
  }
}
