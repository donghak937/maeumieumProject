import 'dart:async';

import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';
import 'check_in_complete_screen.dart';

class UploadScreen extends StatefulWidget {
  const UploadScreen({super.key});

  @override
  State<UploadScreen> createState() => _UploadScreenState();
}

class _UploadScreenState extends State<UploadScreen> {
  Timer? _timer;
  double _progress = 0;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(milliseconds: 220), (_) {
      if (!mounted) return;
      setState(() => _progress = (_progress + 0.1).clamp(0, 1));
      if (_progress >= 1) _timer?.cancel();
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final complete = _progress >= 1;

    return PopScope(
      canPop: complete,
      child: Scaffold(
        body: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(28, 44, 28, 30),
            child: Column(
              children: [
                const PreviewBadge(),
                const Spacer(),
                Container(
                  width: 142,
                  height: 142,
                  decoration: const BoxDecoration(
                    color: AppColors.primarySoft,
                    shape: BoxShape.circle,
                  ),
                  child: Icon(
                    complete
                        ? Icons.cloud_done_rounded
                        : Icons.cloud_upload_rounded,
                    color: AppColors.primary,
                    size: 75,
                  ),
                ),
                const SizedBox(height: 30),
                Text(
                  complete ? '안전하게 보냈어요' : '답변을 보내고 있어요',
                  textAlign: TextAlign.center,
                  style: Theme.of(context).textTheme.headlineMedium,
                ),
                const SizedBox(height: 14),
                Text(
                  complete ? '담당 선생님이 확인할 수 있어요.' : '잠시만 기다려 주세요.',
                  textAlign: TextAlign.center,
                  style: Theme.of(context).textTheme.bodyLarge,
                ),
                const SizedBox(height: 30),
                LinearProgressIndicator(
                  value: _progress,
                  minHeight: 13,
                  borderRadius: BorderRadius.circular(999),
                  backgroundColor: AppColors.border,
                ),
                const SizedBox(height: 10),
                Text(
                  '${(_progress * 100).round()}%',
                  style: const TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const Spacer(),
                LargeActionButton(
                  label: '완료 화면 보기',
                  icon: Icons.arrow_forward_rounded,
                  onPressed: complete
                      ? () {
                          Navigator.of(context).pushReplacement(
                            MaterialPageRoute<void>(
                              builder: (_) => const CheckInCompleteScreen(),
                            ),
                          );
                        }
                      : null,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
