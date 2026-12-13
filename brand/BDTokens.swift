//  Generated from design/tokens/tokens.json by design/tools/build-tokens.mjs. Do not edit.
// SwiftUI. Apps use the system font for Dynamic Type; spacing and radius as CGFloat.
import SwiftUI

enum BD {
    enum Day {
        static let bg = Color(hex: 0xF2F8FC)
        static let bgSection = Color(hex: 0xE2EFFA)
        static let surface = Color(hex: 0xFFFFFF)
        static let surfaceRaised = Color(hex: 0xFFFFFF)
        static let surfaceGlass = Color(red: 1.000, green: 1.000, blue: 1.000).opacity(0.82)
        static let text = Color(hex: 0x0B2A4C)
        static let textBody = Color(hex: 0x0F3358)
        static let textMuted = Color(hex: 0x4C6B88)
        static let textDisabled = Color(hex: 0x6F8EAB)
        static let accent = Color(hex: 0x0A6EA6)
        static let accentHover = Color(hex: 0x075A8A)
        static let accentPressed = Color(hex: 0x074D78)
        static let onAccent = Color(hex: 0xFFFFFF)
        static let accentTint = Color(hex: 0xE2F6FF)
        static let link = Color(hex: 0x0A6EA6)
        static let linkHover = Color(hex: 0x075A8A)
        static let borderSubtle = Color(hex: 0xDCEBF5)
        static let border = Color(hex: 0xC6DCF0)
        static let borderStrong = Color(hex: 0x6F8EAB)
        static let focus = Color(hex: 0x0A6EA6)
        static let warm = Color(hex: 0xFFC266)
        static let onWarm = Color(hex: 0x0F3358)
        static let success = Color(hex: 0x0F7A42)
        static let warning = Color(hex: 0x8A5300)
        static let danger = Color(hex: 0xB3213C)
        static let successTint = Color(hex: 0xE6F7ED)
        static let warningTint = Color(hex: 0xFFF4DD)
        static let dangerTint = Color(hex: 0xFDEAEE)
    }
    enum Night {
        static let bg = Color(hex: 0x12385F)
        static let bgSection = Color(hex: 0x174470)
        static let surface = Color(hex: 0x1D5183)
        static let surfaceRaised = Color(hex: 0x2E6CA3)
        static let surfaceGlass = Color(red: 0.063, green: 0.212, blue: 0.361).opacity(0.6)
        static let text = Color(hex: 0xFFFFFF)
        static let textBody = Color(hex: 0xEEF8FF)
        static let textMuted = Color(hex: 0xC4DCEF)
        static let textDisabled = Color(hex: 0x8FB9E0)
        static let accent = Color(hex: 0x62D6FF)
        static let accentHover = Color(hex: 0xA8ECFF)
        static let accentPressed = Color(hex: 0x2BB3EE)
        static let onAccent = Color(hex: 0x0F3358)
        static let accentTint = Color(red: 0.384, green: 0.839, blue: 1.000).opacity(0.14)
        static let link = Color(hex: 0xBDEEFF)
        static let linkHover = Color(hex: 0xA8ECFF)
        static let borderSubtle = Color(red: 0.745, green: 0.949, blue: 1.000).opacity(0.08)
        static let border = Color(red: 0.627, green: 0.910, blue: 1.000).opacity(0.13)
        static let borderStrong = Color(red: 0.627, green: 0.910, blue: 1.000).opacity(0.6)
        static let focus = Color(hex: 0x62D6FF)
        static let warm = Color(hex: 0xFFC266)
        static let onWarm = Color(hex: 0x0F3358)
        static let success = Color(hex: 0x5EE29A)
        static let warning = Color(hex: 0xFFC24B)
        static let danger = Color(hex: 0xFFADBC)
        static let successTint = Color(red: 0.369, green: 0.886, blue: 0.604).opacity(0.14)
        static let warningTint = Color(red: 1.000, green: 0.761, blue: 0.294).opacity(0.14)
        static let dangerTint = Color(red: 1.000, green: 0.678, blue: 0.737).opacity(0.14)
    }
    enum Space { static let s1: CGFloat = 4; static let s2: CGFloat = 8; static let s3: CGFloat = 12; static let s4: CGFloat = 16; static let s5: CGFloat = 24; static let s6: CGFloat = 32; static let s7: CGFloat = 48; static let s8: CGFloat = 64; static let s9: CGFloat = 96 }
    enum Radius { static let xs: CGFloat = 6; static let sm: CGFloat = 10; static let md: CGFloat = 20; static let lg: CGFloat = 26; static let xl: CGFloat = 34; static let pill: CGFloat = 999 }
    enum Hit { static let min: CGFloat = 44; static let glove: CGFloat = 56 }
    // Each font uses its iOS text style, so Dynamic Type scales it.
    enum Text {
        static let display = Font.system(.largeTitle, design: .default, weight: .heavy)
        static let h1 = Font.system(.title, design: .default, weight: .heavy)
        static let h2 = Font.system(.title2, design: .default, weight: .bold)
        static let h3 = Font.system(.title3, design: .default, weight: .bold)
        static let lead = Font.system(.title3, design: .default, weight: .regular)
        static let body = Font.system(.body, design: .default, weight: .regular)
        static let small = Font.system(.subheadline, design: .default, weight: .regular)
        static let caption = Font.system(.footnote, design: .default, weight: .medium)
        static let label = Font.system(.caption, design: .monospaced, weight: .semibold)
        static let code = Font.system(.footnote, design: .monospaced, weight: .regular)
    }
}

extension Color {
    init(hex: UInt32) {
        self.init(red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)
    }
}
