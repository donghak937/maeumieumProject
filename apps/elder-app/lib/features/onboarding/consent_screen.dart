import 'package:flutter/material.dart';

import '../../theme/app_theme.dart';
import '../../widgets/app_components.dart';
import '../home/home_screen.dart';

class ConsentScreen extends StatefulWidget {
  const ConsentScreen({super.key});

  @override
  State<ConsentScreen> createState() => _ConsentScreenState();
}

class _ConsentScreenState extends State<ConsentScreen> {
  final List<bool> _required = [false, false, false, false];
  bool _familyContact = false;

  bool get _allRequired => _required.every((value) => value);

  void _setAllRequired(bool value) {
    setState(() {
      for (var index = 0; index < _required.length; index++) {
        _required[index] = value;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    const items = [
      ('서비스 이용', '매일 안부와 활동 기능을 사용합니다.'),
      ('음성 녹음', '말씀하신 내용을 녹음하고 전송합니다.'),
      ('민감정보 처리', '돌봄에 필요한 상태 정보를 안전하게 다룹니다.'),
      ('AI 분석', '답변에서 확인이 필요한 신호를 보조적으로 찾습니다.'),
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('이용 동의')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 30),
          children: [
            Text(
              '안전한 이용을 위해\n동의가 필요해요',
              style: Theme.of(context).textTheme.displaySmall,
            ),
            const SizedBox(height: 14),
            Text(
              '필수 항목을 확인하고 선택해 주세요.',
              style: Theme.of(context).textTheme.bodyLarge,
            ),
            const SizedBox(height: 26),
            AppCard(
              color: AppColors.primarySoft,
              child: CheckboxListTile(
                contentPadding: EdgeInsets.zero,
                controlAffinity: ListTileControlAffinity.leading,
                value: _allRequired,
                onChanged: (value) => _setAllRequired(value ?? false),
                title: const Text(
                  '필수 항목 모두 동의',
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.w800),
                ),
                subtitle: const Text('아래 네 가지 필수 동의를 한 번에 선택합니다.'),
              ),
            ),
            const SizedBox(height: 16),
            for (var index = 0; index < items.length; index++) ...[
              _ConsentTile(
                title: items[index].$1,
                description: items[index].$2,
                required: true,
                value: _required[index],
                onChanged: (value) => setState(() => _required[index] = value),
              ),
              const SizedBox(height: 10),
            ],
            _ConsentTile(
              title: '가족 연락',
              description: '필요할 때 등록된 가족에게 연락을 요청합니다.',
              required: false,
              value: _familyContact,
              onChanged: (value) => setState(() => _familyContact = value),
            ),
            const SizedBox(height: 28),
            LargeActionButton(
              label: '동의하고 시작하기',
              icon: Icons.check_rounded,
              onPressed: _allRequired
                  ? () {
                      Navigator.of(context).pushAndRemoveUntil(
                        MaterialPageRoute<void>(
                          builder: (_) => const HomeScreen(),
                        ),
                        (_) => false,
                      );
                    }
                  : null,
            ),
          ],
        ),
      ),
    );
  }
}

class _ConsentTile extends StatelessWidget {
  const _ConsentTile({
    required this.title,
    required this.description,
    required this.required,
    required this.value,
    required this.onChanged,
  });

  final String title;
  final String description;
  final bool required;
  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) {
    return AppCard(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
      child: CheckboxListTile(
        contentPadding: EdgeInsets.zero,
        controlAffinity: ListTileControlAffinity.leading,
        value: value,
        onChanged: (next) => onChanged(next ?? false),
        title: Row(
          children: [
            Expanded(
              child: Text(
                title,
                style: const TextStyle(
                  fontSize: 19,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            Text(
              required ? '필수' : '선택',
              style: TextStyle(
                color: required ? AppColors.primary : AppColors.textMuted,
                fontWeight: FontWeight.w700,
              ),
            ),
          ],
        ),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 5),
          child: Text(description),
        ),
      ),
    );
  }
}
