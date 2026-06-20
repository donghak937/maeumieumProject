import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:maeum_ieum_elder/main.dart';

void main() {
  testWidgets('안부 이야기 목업 흐름을 완료할 수 있다', (tester) async {
    tester.view.physicalSize = const Size(430, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const MainApp());

    await tester.tap(find.text('등록 없이 기능 둘러보기'));
    await tester.pumpAndSettle();

    expect(find.text('오늘 이야기하기'), findsOneWidget);

    await tester.tap(find.text('오늘 이야기하기'));
    await tester.pumpAndSettle();
    expect(find.text('오늘 하루는\n어떻게 보내셨어요?'), findsOneWidget);

    await tester.tap(find.text('답변 시작'));
    await tester.pumpAndSettle();
    expect(find.text('녹음 시작'), findsOneWidget);

    await tester.tap(find.text('녹음 시작'));
    await tester.pump();
    expect(find.text('녹음 멈추기'), findsOneWidget);

    await tester.tap(find.text('녹음 멈추기'));
    await tester.pump();
    expect(find.text('답변 보내기'), findsOneWidget);

    final sendButton = find.widgetWithText(FilledButton, '답변 보내기');
    await tester.tap(sendButton);
    await tester.pumpAndSettle();
    expect(find.text('답변을 보내고 있어요'), findsOneWidget);
    for (var tick = 0; tick < 12; tick++) {
      await tester.pump(const Duration(milliseconds: 250));
    }
    expect(find.text('안전하게 보냈어요'), findsOneWidget);
    expect(find.text('완료 화면 보기'), findsOneWidget);

    await tester.tap(find.widgetWithText(FilledButton, '완료 화면 보기'));
    await tester.pumpAndSettle();
    expect(find.text('오늘 이야기를\n잘 전달했어요'), findsOneWidget);
  });

  testWidgets('도움 요청 화면으로 이동할 수 있다', (tester) async {
    tester.view.physicalSize = const Size(430, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const MainApp());

    await tester.tap(find.text('등록 없이 기능 둘러보기'));
    await tester.pumpAndSettle();

    await tester.tap(find.text('도움이 필요해요'));
    await tester.pumpAndSettle();

    expect(find.text('어떤 도움이 필요하세요?'), findsOneWidget);
    expect(find.text('지금 도움이 필요해요'), findsOneWidget);
  });

  testWidgets('등록과 필수 동의 화면을 완료할 수 있다', (tester) async {
    tester.view.physicalSize = const Size(430, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const MainApp());
    expect(find.text('기기를 등록할게요'), findsOneWidget);

    await tester.tap(find.text('등록하고 계속하기'));
    await tester.pumpAndSettle();
    expect(find.text('필수 항목 모두 동의'), findsOneWidget);

    await tester.tap(find.text('필수 항목 모두 동의'));
    await tester.pump();
    final startButton = find.text('동의하고 시작하기');
    await tester.scrollUntilVisible(startButton, 300);
    await tester.tap(startButton);
    await tester.pumpAndSettle();

    expect(find.text('오늘 이야기하기'), findsOneWidget);
  });
}
