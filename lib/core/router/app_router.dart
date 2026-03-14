import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/presentation/pages/login_page.dart';
import '../../features/auth/presentation/pages/register_page.dart';
import '../../features/home/presentation/pages/home_page.dart';
import '../../features/products/presentation/pages/product_list_page.dart';
import '../../features/products/presentation/pages/product_detail_page.dart';
import '../../features/leads/presentation/pages/lead_list_page.dart';
import '../../features/leads/presentation/pages/lead_add_page.dart';
import '../../features/orders/presentation/pages/order_list_page.dart';
import '../../features/orders/presentation/pages/order_detail_page.dart';
import '../../features/commission/presentation/pages/commission_page.dart';
import '../../features/training/presentation/pages/training_page.dart';
import '../../features/training/presentation/pages/course_detail_page.dart';
import '../../features/data/presentation/pages/data_page.dart';
import '../../features/profile/presentation/pages/profile_page.dart';
import '../../core/widgets/main_scaffold.dart';

class AppRouter {
  static final _rootNavigatorKey = GlobalKey<NavigatorState>();
  static final _shellNavigatorKey = GlobalKey<NavigatorState>();

  static final router = GoRouter(
    initialLocation: '/login',
    navigatorKey: _rootNavigatorKey,
    routes: [
      // 登录注册
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginPage(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterPage(),
      ),

      // 带底部导航的主页面
      ShellRoute(
        navigatorKey: _shellNavigatorKey,
        builder: (context, state, child) => MainScaffold(child: child),
        routes: [
          GoRoute(
            path: '/home',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: HomePage(),
            ),
          ),
          GoRoute(
            path: '/products',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: ProductListPage(),
            ),
          ),
          GoRoute(
            path: '/leads',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: LeadListPage(),
            ),
          ),
          GoRoute(
            path: '/orders',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: OrderListPage(),
            ),
          ),
          GoRoute(
            path: '/profile',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: ProfilePage(),
            ),
          ),
        ],
      ),

      // 不带底部导航的详情页
      GoRoute(
        path: '/product/:id',
        builder: (context, state) => ProductDetailPage(
          productId: state.pathParameters['id']!,
        ),
      ),
      GoRoute(
        path: '/lead/add',
        builder: (context, state) => const LeadAddPage(),
      ),
      GoRoute(
        path: '/order/:id',
        builder: (context, state) => OrderDetailPage(
          orderId: state.pathParameters['id']!,
        ),
      ),
      GoRoute(
        path: '/commission',
        builder: (context, state) => const CommissionPage(),
      ),
      GoRoute(
        path: '/training',
        builder: (context, state) => const TrainingPage(),
      ),
      GoRoute(
        path: '/course/:id',
        builder: (context, state) => CourseDetailPage(
          courseId: state.pathParameters['id']!,
        ),
      ),
      GoRoute(
        path: '/data',
        builder: (context, state) => const DataPage(),
      ),
    ],
  );
}
