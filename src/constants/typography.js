export const FONTS = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semiBold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
};

export const ls = (fontSize) => fontSize * -0.04;

export const text = (fontSize, weight = "regular") => ({
  fontFamily: FONTS[weight],
  fontSize,
  letterSpacing: ls(fontSize),
});

export const TEXT = {
  display: text(56, "bold"),
  heading: text(20, "bold"),
  title: text(15, "semiBold"),
  body: text(13, "regular"),
  bodyStrong: text(13, "medium"),
  caption: text(11, "medium"),
  overline: { fontFamily: FONTS.medium, fontSize: 10, letterSpacing: 0.8 },
};
