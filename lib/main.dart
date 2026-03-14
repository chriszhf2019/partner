import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'app.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // 初始化Hive
  await Hive.initFlutter();

  // 打开常用Box
  await Hive.openBox('settings');
  await Hive.openBox('user');

  runApp(
    const ProviderScope(
      child: ChannelPartnerApp(),
    ),
  );
}
