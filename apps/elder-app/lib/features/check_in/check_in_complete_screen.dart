import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';

class CheckInCompleteScreen extends StatelessWidget {
  const CheckInCompleteScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(28, 44, 28, 30),
          child: Column(
            children: [
              const PreviewBadge(),
              const Spacer(),
              Container(
                width: 144,
                height: 144,
                decoration: const BoxDecoration(
                  color: AppColors.primarySoft,
                  shape: BoxShape.circle,
                ),
                child: const Icon(
                  Icons.check_rounded,
                  color: AppColors.primary,
                  size: 80,
                ),
              ),
              const SizedBox(height: 30),
              Text(
                '오늘 이야기를\n잘 전달했어요',
                textAlign: TextAlign.center,
                style: Theme.of(context).textTheme.displaySmall,
              ),
              const SizedBox(height: 16),
              Text(
                '참 잘하셨어요.\n편안한 하루 보내세요.',
                textAlign: TextAlign.center,
                style: Theme.of(context).textTheme.bodyLarge,
              ),
              const Spacer(),
              LargeActionButton(
                label: '홈으로 돌아가기',
                icon: Icons.home_rounded,
                onPressed: () {
                  Navigator.of(context).popUntil((route) => route.isFirst);
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}
