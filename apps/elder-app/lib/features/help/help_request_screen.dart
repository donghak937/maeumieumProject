import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';

class HelpRequestScreen extends StatelessWidget {
  const HelpRequestScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('도움 요청')),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 28),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const PreviewBadge(),
              const SizedBox(height: 28),
              Text(
                '어떤 도움이 필요하세요?',
                style: Theme.of(context).textTheme.headlineMedium,
              ),
              const SizedBox(height: 10),
              Text(
                '아래에서 한 가지를 선택해 주세요.',
                style: Theme.of(context).textTheme.bodyLarge,
              ),
              const SizedBox(height: 30),
              LargeOutlinedButton(
                label: '담당 선생님 연락 요청',
                icon: Icons.support_agent_rounded,
                onPressed: () => _confirm(context, '담당 선생님 연락 요청'),
              ),
              const SizedBox(height: 14),
              LargeOutlinedButton(
                label: '가족에게 연락 요청',
                icon: Icons.family_restroom_rounded,
                onPressed: () => _confirm(context, '가족 연락 요청'),
              ),
              const SizedBox(height: 14),
              LargeActionButton(
                label: '지금 도움이 필요해요',
                icon: Icons.emergency_rounded,
                backgroundColor: AppColors.danger,
                onPressed: () => _confirm(context, '긴급 도움 요청'),
              ),
              const Spacer(),
              AppCard(
                color: const Color(0xFFFFF4E5),
                child: Row(
                  children: [
                    const Icon(
                      Icons.info_outline_rounded,
                      color: Color(0xFF8A551E),
                      size: 31,
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Text(
                        '위급한 상황에서는 가까운 사람이나 119에 직접 연락해 주세요.',
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: const Color(0xFF6D461B),
                          fontWeight: FontWeight.w600,
                        ),
                      ),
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

  void _confirm(BuildContext context, String title) {
    showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(title),
        content: const Text('현재는 화면 미리보기라 실제 요청이 전송되지는 않습니다.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('취소'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('확인'),
          ),
        ],
      ),
    );
  }
}
