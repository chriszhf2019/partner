import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'core/theme/app_theme.dart';
import 'core/router/app_router.dart';
import 'core/widgets/main_scaffold.dart';

class ChannelPartnerApp extends ConsumerStatefulWidget {
  const ChannelPartnerApp({super.key});

  @override
  ConsumerState<ChannelPartnerApp> createState() => _ChannelPartnerAppState();
}

class _ChannelPartnerAppState extends ConsumerState<ChannelPartnerApp> {
  late final GoRouter _router;

  @override
  void initState() {
    super.initState();
    _router = AppRouter.router;
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: '渠道伙伴',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.light,
      routerConfig: _router,
    );
  }
}
