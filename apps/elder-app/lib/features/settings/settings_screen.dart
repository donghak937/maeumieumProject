import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';
import '../onboarding/registration_screen.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  bool _largeText = true;
  bool _notifications = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('설정')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 30),
          children: [
            const PreviewBadge(),
            const SizedBox(height: 24),
            Text('안부 알림', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 12),
            AppCard(
              child: Column(
                children: [
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('매일 알림 받기'),
                    subtitle: const Text('오늘의 안부 시간을 알려드려요.'),
                    value: _notifications,
                    onChanged: (value) =>
                        setState(() => _notifications = value),
                  ),
                  const Divider(color: AppColors.border),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.schedule_rounded),
                    title: const Text('알림 시간'),
                    subtitle: const Text('매일 오전 9:00'),
                    trailing: const Icon(Icons.chevron_right_rounded),
                    onTap: () => _showPreview(context, '알림 시간 변경'),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 28),
            Text('보기와 듣기', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 12),
            AppCard(
              child: Column(
                children: [
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('큰 글씨 사용'),
                    subtitle: const Text('화면 글씨를 크고 선명하게 표시합니다.'),
                    value: _largeText,
                    onChanged: (value) => setState(() => _largeText = value),
                  ),
                  const Divider(color: AppColors.border),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.language_rounded),
                    title: const Text('사용 언어'),
                    subtitle: const Text('한국어'),
                    trailing: const Icon(Icons.chevron_right_rounded),
                    onTap: () => _showPreview(context, '사용 언어'),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 28),
            Text('내 정보', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 12),
            AppCard(
              child: Column(
                children: [
                  const ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: Icon(Icons.phone_android_rounded),
                    title: Text('등록된 기기'),
                    subtitle: Text('이 기기가 안전하게 연결되어 있어요.'),
                    trailing: Icon(
                      Icons.verified_rounded,
                      color: AppColors.primary,
                    ),
                  ),
                  const Divider(color: AppColors.border),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.policy_rounded),
                    title: const Text('동의 내역'),
                    trailing: const Icon(Icons.chevron_right_rounded),
                    onTap: () => _showPreview(context, '동의 내역'),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 26),
            LargeOutlinedButton(
              label: '등록 화면 다시 보기',
              icon: Icons.restart_alt_rounded,
              onPressed: () {
                Navigator.of(context).pushAndRemoveUntil(
                  MaterialPageRoute<void>(
                    builder: (_) => const RegistrationScreen(),
                  ),
                  (_) => false,
                );
              },
            ),
            const SizedBox(height: 18),
            const Center(
              child: Text(
                '마음이음 데모 0.1.0',
                style: TextStyle(color: AppColors.textMuted),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _showPreview(BuildContext context, String title) {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(title),
        content: const Text('이 기능의 설정 화면을 보여주는 데모입니다.'),
        actions: [
          FilledButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('확인'),
          ),
        ],
      ),
    );
  }
}
