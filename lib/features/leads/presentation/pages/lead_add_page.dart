import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/theme/app_theme.dart';

class LeadAddPage extends StatefulWidget {
  const LeadAddPage({super.key});

  @override
  State<LeadAddPage> createState() => _LeadAddPageState();
}

class _LeadAddPageState extends State<LeadAddPage> {
  final _formKey = GlobalKey<FormState>();
  final _companyController = TextEditingController();
  final _contactController = TextEditingController();
  final _phoneController = TextEditingController();
  final _emailController = TextEditingController();
  final _budgetController = TextEditingController();
  final _remarkController = TextEditingController();
  String? _selectedProduct;

  final List<String> _products = [
    'CloudServer Pro 企业版',
    'DataVault 存储阵列',
    'SecureGate 防火墙',
    'NetSwitch 核心交换机',
    'OfficeSuite 办公软件',
  ];

  void _handleSubmit() {
    if (_formKey.currentState?.validate() ?? false) {
      // TODO: 调用提交API
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('商机提交成功'),
          backgroundColor: AppColors.success,
        ),
      );
      context.pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('报备商机'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => context.pop(),
        ),
      ),
      body: Form(
        key: _formKey,
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // 提示信息
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: AppColors.primary.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Row(
                  children: [
                    Icon(
                      Icons.info_outline,
                      color: AppColors.primary,
                      size: 20,
                    ),
                    SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        '提交商机后可获得报备保护期，60天内如有其他渠道商跟进同一客户，保护期内业绩归属于您',
                        style: TextStyle(
                          fontSize: 12,
                          color: AppColors.primary,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // 企业信息
              const _SectionTitle(title: '企业信息'),
              const SizedBox(height: 12),
              TextFormField(
                controller: _companyController,
                decoration: const InputDecoration(
                  labelText: '客户企业名称',
                  hintText: '请输入客户企业全称',
                  prefixIcon: Icon(Icons.business_outlined),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return '请输入企业名称';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _emailController,
                keyboardType: TextInputType.emailAddress,
                decoration: const InputDecoration(
                  labelText: '企业邮箱',
                  hintText: '请输入企业邮箱（选填）',
                  prefixIcon: Icon(Icons.email_outlined),
                ),
              ),
              const SizedBox(height: 24),

              // 联系人信息
              const _SectionTitle(title: '联系人信息'),
              const SizedBox(height: 12),
              TextFormField(
                controller: _contactController,
                decoration: const InputDecoration(
                  labelText: '联系人姓名',
                  hintText: '请输入联系人姓名',
                  prefixIcon: Icon(Icons.person_outlined),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return '请输入联系人姓名';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _phoneController,
                keyboardType: TextInputType.phone,
                decoration: const InputDecoration(
                  labelText: '联系电话',
                  hintText: '请输入联系人电话',
                  prefixIcon: Icon(Icons.phone_outlined),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return '请输入联系电话';
                  }
                  if (value.length != 11) {
                    return '请输入正确的手机号';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 24),

              // 需求信息
              const _SectionTitle(title: '需求信息'),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: _selectedProduct,
                decoration: const InputDecoration(
                  labelText: '意向产品',
                  hintText: '请选择意向产品',
                  prefixIcon: Icon(Icons.inventory_2_outlined),
                ),
                items: _products
                    .map((product) => DropdownMenuItem(
                          value: product,
                          child: Text(product),
                        ))
                    .toList(),
                onChanged: (value) {
                  setState(() {
                    _selectedProduct = value;
                  });
                },
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return '请选择意向产品';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _budgetController,
                keyboardType: TextInputType.number,
                decoration: const InputDecoration(
                  labelText: '预算金额',
                  hintText: '请输入预算金额',
                  prefixIcon: Icon(Icons.attach_money),
                  suffixText: '元',
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return '请输入预算金额';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _remarkController,
                maxLines: 3,
                decoration: const InputDecoration(
                  labelText: '备注说明',
                  hintText: '请输入其他需求说明（选填）',
                  alignLabelWithHint: true,
                ),
              ),
              const SizedBox(height: 32),

              // 提交按钮
              ElevatedButton(
                onPressed: _handleSubmit,
                child: const Text('提交商机'),
              ),
              const SizedBox(height: 16),
            ],
          ),
        ),
      ),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  final String title;

  const _SectionTitle({required this.title});

  @override
  Widget build(BuildContext context) {
    return Text(
      title,
      style: const TextStyle(
        fontSize: 16,
        fontWeight: FontWeight.bold,
        color: AppColors.textPrimary,
      ),
    );
  }
}
