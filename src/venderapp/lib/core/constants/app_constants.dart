class AppConstants {
  static const appName = 'Thelawala Vendor';

  /// 10.0.2.2 is the host machine as seen from the Android emulator.
  /// Override with: flutter run --dart-define=API_URL=http://host:8000
  static const apiUrl = String.fromEnvironment('API_URL', defaultValue: 'http://10.0.2.2:8000');
}
