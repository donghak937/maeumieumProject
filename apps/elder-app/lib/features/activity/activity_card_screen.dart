import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';

class ActivityCardScreen extends StatelessWidget {
  const ActivityCardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('오늘의 활동')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 28),
          children: [
            const PreviewBadge(),
            const SizedBox(height: 24),
            AppCard(
              color: const Color(0xFFFFF5EB),
              padding: const EdgeInsets.fromLTRB(24, 30, 24, 30),
              child: Column(
                children: [
                  Container(
                    width: 104,
                    height: 104,
                    decoration: const BoxDecoration(
                      color: Color(0xFFFFE4C8),
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(
                      Icons.directions_walk_rounded,
                      color: Color(0xFF9A541F),
                      size: 58,
                    ),
                  ),
                  const SizedBox(height: 24),
                  Text(
                    '햇빛 보며 10분 걷기',
                    textAlign: TextAlign.center,
                    style: Theme.of(context).textTheme.headlineMedium,
                  ),
                  const SizedBox(height: 15),
                  Text(
                    '집 주변이나 복도를 천천히 걸어 보세요. 힘들면 바로 쉬어도 괜찮아요.',
                    textAlign: TextAlign.center,
                    style: Theme.of(context).textTheme.bodyLarge,
                  ),
                  const SizedBox(height: 22),
                  OutlinedButton.icon(
                    onPressed: () => _showPreviewMessage(context),
                    icon: const Icon(Icons.volume_up_rounded),
                    label: const Text('설명 듣기'),
                    style: OutlinedButton.styleFrom(
                      minimumSize: const Size(0, 58),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            LargeActionButton(
              label: '활동을 마쳤어요',
              icon: Icons.check_circle_rounded,
              onPressed: () => _finish(context, '활동을 완료한 화면으로 표시했어요.'),
            ),
            const SizedBox(height: 11),
            LargeOutlinedButton(
              label: '조금 어려웠어요',
              icon: Icons.sentiment_neutral_rounded,
              onPressed: () => _finish(context, '어려웠다는 응답 화면을 확인했어요.'),
            ),
            const SizedBox(height: 11),
            TextButton(
              onPressed: () => Navigator.pop(context),
              style: TextButton.styleFrom(minimumSize: const Size(0, 58)),
              child: const Text(
                '나중에 하기',
                style: TextStyle(fontSize: 18, color: AppColors.textMuted),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _showPreviewMessage(BuildContext context) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(const SnackBar(content: Text('음성 설명은 다음 단계에서 연결합니다.')));
  }

  void _finish(BuildContext context, String message) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(message)));
  }
}
