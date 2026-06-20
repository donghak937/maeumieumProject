import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';
import '../activity/activity_card_screen.dart';
import '../check_in/check_in_intro_screen.dart';
import '../help/help_request_screen.dart';
import '../settings/settings_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  String _todayLabel() {
    final now = DateTime.now();
    const weekdays = ['월', '화', '수', '목', '금', '토', '일'];
    return '${now.month}월 ${now.day}일 ${weekdays[now.weekday - 1]}요일';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(24, 22, 24, 32),
          children: [
            Row(
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: const BoxDecoration(
                    color: AppColors.primary,
                    shape: BoxShape.circle,
                  ),
                  child: const Icon(
                    Icons.favorite_rounded,
                    color: Colors.white,
                    size: 27,
                  ),
                ),
                const SizedBox(width: 13),
                const Expanded(
                  child: Text(
                    '마음이음',
                    style: TextStyle(
                      color: AppColors.primaryDark,
                      fontSize: 24,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
                IconButton.filledTonal(
                  tooltip: '설정',
                  onPressed: () {
                    Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder: (_) => const SettingsScreen(),
                      ),
                    );
                  },
                  icon: const Icon(Icons.settings_rounded),
                ),
              ],
            ),
            const SizedBox(height: 34),
            Text(_todayLabel(), style: Theme.of(context).textTheme.bodyLarge),
            const SizedBox(height: 7),
            Text('오늘도 반가워요', style: Theme.of(context).textTheme.displaySmall),
            const SizedBox(height: 26),
            AppCard(
              color: AppColors.primarySoft,
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 58,
                    height: 58,
                    decoration: const BoxDecoration(
                      color: AppColors.surface,
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(
                      Icons.chat_bubble_rounded,
                      color: AppColors.primary,
                      size: 29,
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          '오늘 안부를 기다리고 있어요',
                          style: TextStyle(
                            color: AppColors.primaryDark,
                            fontSize: 21,
                            height: 1.35,
                            fontWeight: FontWeight.w800,
                          ),
                        ),
                        const SizedBox(height: 7),
                        Text(
                          '편하게 말씀해 주세요. 천천히 해도 괜찮아요.',
                          style: Theme.of(context).textTheme.bodyMedium,
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 18),
            LargeActionButton(
              label: '오늘 이야기하기',
              icon: Icons.mic_rounded,
              onPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => const CheckInIntroScreen(),
                  ),
                );
              },
            ),
            const SizedBox(height: 34),
            Text('오늘의 활동', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 13),
            AppCard(
              onTap: () {
                Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => const ActivityCardScreen(),
                  ),
                );
              },
              child: Row(
                children: [
                  Container(
                    width: 68,
                    height: 68,
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFEBD8),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: const Icon(
                      Icons.directions_walk_rounded,
                      color: Color(0xFF9A541F),
                      size: 36,
                    ),
                  ),
                  const SizedBox(width: 17),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '햇빛 보며 10분 걷기',
                          style: TextStyle(
                            color: AppColors.text,
                            fontSize: 20,
                            fontWeight: FontWeight.w800,
                          ),
                        ),
                        SizedBox(height: 6),
                        Text(
                          '가볍게 몸을 움직여 보세요',
                          style: TextStyle(
                            color: AppColors.textMuted,
                            fontSize: 16,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const Icon(Icons.chevron_right_rounded, size: 31),
                ],
              ),
            ),
            const SizedBox(height: 32),
            LargeOutlinedButton(
              label: '담당 선생님 연락',
              icon: Icons.support_agent_rounded,
              onPressed: () => _showPreparing(context, '담당 선생님 연락'),
            ),
            const SizedBox(height: 12),
            LargeOutlinedButton(
              label: '도움이 필요해요',
              icon: Icons.volunteer_activism_rounded,
              foregroundColor: AppColors.danger,
              onPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => const HelpRequestScreen(),
                  ),
                );
              },
            ),
          ],
        ),
      ),
    );
  }

  void _showPreparing(BuildContext context, String feature) {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(feature),
        content: const Text('화면을 먼저 구성했어요. 실제 연결 기능은 다음 단계에서 추가합니다.'),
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
