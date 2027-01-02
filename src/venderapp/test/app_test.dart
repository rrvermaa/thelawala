import 'package:flutter_test/flutter_test.dart';
import 'package:venderapp/app/app.dart';

void main() {
  testWidgets('shows the home screen', (tester) async {
    await tester.pumpWidget(const VendorApp());

    expect(find.text('Welcome, vendor'), findsOneWidget);
  });
}
