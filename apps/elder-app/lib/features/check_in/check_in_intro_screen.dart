import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';
import 'recording_screen.dart';

class CheckInIntroScreen extends StatelessWidget {
  const CheckInIntroScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('오늘의 이야기')),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 28),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const PreviewBadge(),
              const SizedBox(height: 28),
              Text('오늘의 질문이에요', style: Theme.of(context).textTheme.titleLarge),
              const SizedBox(height: 14),
              Expanded(
                child: AppCard(
                  color: AppColors.primarySoft,
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Container(
                        width: 74,
                        height: 74,
                        decoration: const BoxDecoration(
                          color: AppColors.surface,
                          shape: BoxShape.circle,
                        ),
                        child: const Icon(
                          Icons.wb_sunny_rounded,
                          color: AppColors.accent,
                          size: 40,
                        ),
                      ),
                      const SizedBox(height: 24),
                      Text(
                        '오늘 하루는\n어떻게 보내셨어요?',
                        textAlign: TextAlign.center,
                        style: Theme.of(context).textTheme.headlineMedium,
                      ),
                      const SizedBox(height: 25),
                      OutlinedButton.icon(
                        onPressed: () {
                          ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(
                              content: Text('질문 음성 재생은 다음 단계에서 연결합니다.'),
                            ),
                          );
                        },
                        icon: const Icon(Icons.volume_up_rounded, size: 27),
                        label: const Text('질문 다시 듣기'),
                        style: OutlinedButton.styleFrom(
                          minimumSize: const Size(0, 58),
                          foregroundColor: AppColors.primaryDark,
                          side: const BorderSide(color: AppColors.primary),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 20),
              LargeActionButton(
                label: '답변 시작',
                icon: Icons.mic_rounded,
                onPressed: () {
                  Navigator.of(context).push(
                    MaterialPageRoute<void>(
                      builder: (_) => const RecordingScreen(),
                    ),
                  );
                },
              ),
              const SizedBox(height: 10),
              TextButton(
                onPressed: () => Navigator.pop(context),
                style: TextButton.styleFrom(minimumSize: const Size(0, 56)),
                child: const Text(
                  '나중에 하기',
                  style: TextStyle(fontSize: 18, color: AppColors.textMuted),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
