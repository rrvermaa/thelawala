# Vendor app (Flutter)

The `android/` and `ios/` folders are not generated yet. With Flutter installed, run once:

```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```

## Layout

```
lib/
  main.dart                entry point
  app/                     root widget
  core/                    constants, network, theme, utils
  features/<name>/         auth, home, products, orders, profile
    data/                  API calls and repositories
    domain/                models and business rules
    presentation/          screens and widgets
  shared/widgets/          widgets used by several features
assets/                    images, icons, fonts
test/                      tests
```
