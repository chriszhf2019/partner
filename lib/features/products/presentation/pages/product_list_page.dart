import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/theme/app_theme.dart';

class ProductListPage extends StatefulWidget {
  const ProductListPage({super.key});

  @override
  State<ProductListPage> createState() => _ProductListPageState();
}

class _ProductListPageState extends State<ProductListPage> {
  final List<String> _categories = ['全部', '服务器', '存储', '网络', '安全', '软件'];
  int _selectedCategory = 0;

  final List<Map<String, dynamic>> _products = [
    {
      'id': '1',
      'name': 'CloudServer Pro 企业版',
      'category': '服务器',
      'price': '¥15,800起',
      'description': '高性能企业级服务器，支持弹性扩展',
      'image': 'server',
      'tags': ['热销', '新品'],
    },
    {
      'id': '2',
      'name': 'DataVault 存储阵列',
      'category': '存储',
      'price': '¥28,500起',
      'description': '企业级存储解决方案，支持海量数据',
      'image': 'storage',
      'tags': ['旗舰'],
    },
    {
      'id': '3',
      'name': 'SecureGate 防火墙',
      'category': '安全',
      'price': '¥12,000起',
      'description': '下一代防火墙，保障网络安全',
      'image': 'security',
      'tags': ['推荐'],
    },
    {
      'id': '4',
      'name': 'NetSwitch 核心交换机',
      'category': '网络',
      'price': '¥8,600起',
      'description': '万兆核心交换机，支持SDN',
      'image': 'network',
      'tags': [],
    },
    {
      'id': '5',
      'name': 'OfficeSuite 办公软件',
      'category': '软件',
      'price': '¥2,800/年起',
      'description': '一站式企业办公套件',
      'image': 'software',
      'tags': ['热销'],
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('产品中心'),
        actions: [
          IconButton(
            icon: const Icon(Icons.search),
            onPressed: () {},
          ),
        ],
      ),
      body: Column(
        children: [
          // 分类筛选
          Container(
            height: 50,
            color: AppColors.surface,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              itemCount: _categories.length,
              itemBuilder: (context, index) {
                final isSelected = _selectedCategory == index;
                return Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 8),
                  child: FilterChip(
                    label: Text(_categories[index]),
                    selected: isSelected,
                    onSelected: (selected) {
                      setState(() {
                        _selectedCategory = index;
                      });
                    },
                    backgroundColor: AppColors.background,
                    selectedColor: AppColors.primary.withOpacity(0.1),
                    labelStyle: TextStyle(
                      color: isSelected ? AppColors.primary : AppColors.textSecondary,
                      fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
                    ),
                    side: BorderSide(
                      color: isSelected ? AppColors.primary : AppColors.border,
                    ),
                    showCheckmark: false,
                  ),
                );
              },
            ),
          ),

          // 产品列表
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _products.length,
              itemBuilder: (context, index) {
                return _ProductCard(
                  product: _products[index],
                  onTap: () => context.push('/product/${_products[index]['id']}'),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

class _ProductCard extends StatelessWidget {
  final Map<String, dynamic> product;
  final VoidCallback onTap;

  const _ProductCard({
    required this.product,
    required this.onTap,
  });

  IconData _getProductIcon(String image) {
    switch (image) {
      case 'server':
        return Icons.dns;
      case 'storage':
        return Icons.storage;
      case 'security':
        return Icons.security;
      case 'network':
        return Icons.router;
      case 'software':
        return Icons.computer;
      default:
        return Icons.inventory_2;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              // 产品图标
              Container(
                width: 80,
                height: 80,
                decoration: BoxDecoration(
                  color: AppColors.primary.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Icon(
                  _getProductIcon(product['image']),
                  size: 36,
                  color: AppColors.primary,
                ),
              ),
              const SizedBox(width: 16),
              // 产品信息
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // 标签
                    if ((product['tags'] as List).isNotEmpty)
                      Wrap(
                        spacing: 6,
                        children: (product['tags'] as List)
                            .map<Widget>((tag) => Container(
                                  padding: const EdgeInsets.symmetric(
                                    horizontal: 6,
                                    vertical: 2,
                                  ),
                                  decoration: BoxDecoration(
                                    color: tag == '热销'
                                        ? AppColors.error.withOpacity(0.1)
                                        : AppColors.primary.withOpacity(0.1),
                                    borderRadius: BorderRadius.circular(4),
                                  ),
                                  child: Text(
                                    tag,
                                    style: TextStyle(
                                      fontSize: 10,
                                      color: tag == '热销'
                                          ? AppColors.error
                                          : AppColors.primary,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ))
                            .toList(),
                      ),
                    const SizedBox(height: 6),
                    // 名称
                    Text(
                      product['name'],
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: AppColors.textPrimary,
                      ),
                    ),
                    const SizedBox(height: 4),
                    // 描述
                    Text(
                      product['description'],
                      style: const TextStyle(
                        fontSize: 12,
                        color: AppColors.textSecondary,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 8),
                    // 价格
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          product['price'],
                          style: const TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                            color: AppColors.error,
                          ),
                        ),
                        const Icon(
                          Icons.arrow_forward_ios,
                          size: 16,
                          color: AppColors.textTertiary,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
