import 'dart:async';

import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';
import 'upload_screen.dart';

enum RecordingUiState { ready, recording, recorded }

class RecordingScreen extends StatefulWidget {
  const RecordingScreen({super.key});

  @override
  State<RecordingScreen> createState() => _RecordingScreenState();
}

class _RecordingScreenState extends State<RecordingScreen> {
  RecordingUiState _state = RecordingUiState.ready;
  Timer? _timer;
  int _seconds = 0;

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _startRecording() {
    _timer?.cancel();
    setState(() {
      _state = RecordingUiState.recording;
      _seconds = 0;
    });
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() => _seconds++);
    });
  }

  void _stopRecording() {
    _timer?.cancel();
    setState(() => _state = RecordingUiState.recorded);
  }

  String get _timeLabel {
    final minutes = (_seconds ~/ 60).toString().padLeft(2, '0');
    final seconds = (_seconds % 60).toString().padLeft(2, '0');
    return '$minutes:$seconds';
  }

  @override
  Widget build(BuildContext context) {
    final isRecording = _state == RecordingUiState.recording;
    final isRecorded = _state == RecordingUiState.recorded;

    return Scaffold(
      appBar: AppBar(title: const Text('답변하기')),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 28),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const PreviewBadge(),
              const Spacer(),
              Semantics(
                liveRegion: true,
                label: isRecording ? '녹음 중 $_timeLabel' : null,
                child: AnimatedContainer(
                  duration: const Duration(milliseconds: 250),
                  width: 168,
                  height: 168,
                  margin: const EdgeInsets.symmetric(horizontal: 80),
                  decoration: BoxDecoration(
                    color: isRecording
                        ? const Color(0xFFFFE4E1)
                        : AppColors.primarySoft,
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: isRecording
                          ? const Color(0xFFE76B62)
                          : AppColors.primary,
                      width: 5,
                    ),
                  ),
                  child: Icon(
                    isRecorded ? Icons.check_rounded : Icons.mic_rounded,
                    size: 76,
                    color: isRecording
                        ? const Color(0xFFC54840)
                        : AppColors.primary,
                  ),
                ),
              ),
              const SizedBox(height: 30),
              Text(
                switch (_state) {
                  RecordingUiState.ready => '편하게 말씀해 주세요',
                  RecordingUiState.recording => '말씀을 듣고 있어요',
                  RecordingUiState.recorded => '답변이 준비됐어요',
                },
                textAlign: TextAlign.center,
                style: Theme.of(context).textTheme.headlineMedium,
              ),
              const SizedBox(height: 10),
              Text(
                isRecording
                    ? _timeLabel
                    : isRecorded
                    ? '보내기 전에 다시 녹음할 수도 있어요.'
                    : '녹음 시작 버튼을 눌러 주세요.',
                textAlign: TextAlign.center,
                style: isRecording
                    ? const TextStyle(
                        color: AppColors.danger,
                        fontSize: 28,
                        fontWeight: FontWeight.w800,
                      )
                    : Theme.of(context).textTheme.bodyLarge,
              ),
              const Spacer(),
              if (_state == RecordingUiState.ready)
                LargeActionButton(
                  label: '녹음 시작',
                  icon: Icons.mic_rounded,
                  onPressed: _startRecording,
                ),
              if (isRecording)
                LargeActionButton(
                  label: '녹음 멈추기',
                  icon: Icons.stop_rounded,
                  backgroundColor: AppColors.danger,
                  onPressed: _stopRecording,
                ),
              if (isRecorded) ...[
                LargeOutlinedButton(
                  label: '녹음 듣기',
                  icon: Icons.play_arrow_rounded,
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('음성 재생 기능은 다음 단계에서 연결합니다.')),
                    );
                  },
                ),
                const SizedBox(height: 11),
                LargeOutlinedButton(
                  label: '다시 녹음',
                  icon: Icons.refresh_rounded,
                  onPressed: _startRecording,
                ),
                const SizedBox(height: 11),
                LargeActionButton(
                  label: '답변 보내기',
                  icon: Icons.send_rounded,
                  onPressed: () {
                    Navigator.of(context).pushReplacement(
                      MaterialPageRoute<void>(
                        builder: (_) => const UploadScreen(),
                      ),
                    );
                  },
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
