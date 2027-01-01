// Written by scripts/copy-site-fonts.mjs. Don't edit by hand.

export type FontFace = { file: string; style: string; weight: string; range: string };

export const fontFaces = {
  "Bebas Neue": [
    {
      "file": "bebas-neue-latin-ext-400-normal.woff2",
      "style": "normal",
      "weight": "400",
      "range": "U+D, U+20, U+A0, U+100-130, U+132-151, U+154-17E, U+192, U+1FC-1FF, U+218-21B, U+237, U+2BC, U+2C7, U+2C9, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E02-1E03, U+1E0A-1E0B, U+1E1E-1E1F, U+1E40-1E41, U+1E56-1E57, U+1E60-1E61, U+1E6A-1E6B, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+2020, U+20B9, U+20BF, U+2113"
    },
    {
      "file": "bebas-neue-latin-400-normal.woff2",
      "style": "normal",
      "weight": "400",
      "range": "U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+2BC, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2002, U+200B, U+2012-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215"
    },
    {
      "file": "bebas-neue-extra-400-normal.woff2",
      "style": "normal",
      "weight": "400",
      "range": "U+2D8-2D9, U+2DB, U+312, U+335-338, U+394, U+3A9, U+3BC, U+3C0, U+2003, U+2007-2008, U+2021, U+2030, U+2070, U+2074-2079, U+2080-2089, U+2116-2117, U+2120, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2202, U+2205-2206, U+220F, U+2211, U+2219-221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA-25CB, U+E0FF, U+EFFD, U+F000, U+F8FF"
    }
  ],
  "Cormorant Garamond": [
    {
      "file": "cormorant-garamond-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "cormorant-garamond-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+20, U+A0, U+462-463, U+46A-46B, U+472-475, U+48A-48F, U+492-4A5, U+4A8-4AF, U+4B2-4FF, U+510-513, U+51A-51D, U+524-529, U+52E-52F, U+20B4"
    },
    {
      "file": "cormorant-garamond-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+20, U+A0, U+100-130, U+132-151, U+154-17F, U+18F, U+192, U+197, U+1A0-1A1, U+1AF-1B0, U+1CD-1DC, U+1E2-1E3, U+1E6-1EB, U+1F8-21B, U+232-233, U+237, U+244, U+251, U+259, U+261, U+268, U+289, U+2BC, U+2BE-2BF, U+2C7-2C8, U+2CA-2CC, U+2DD, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323, U+326-328, U+32D-32E, U+331, U+1DB0, U+1E0C-1E0F, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E30-1E31, U+1E36-1E3B, U+1E3E-1E4B, U+1E5A-1E63, U+1E6C-1E6F, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A4, U+20A6-20A7, U+20AA-20AB, U+20AE, U+20B1-20B2, U+20B4-20B5, U+20B8-20BA, U+20BD, U+2113, U+A729, U+A78B-A78C"
    },
    {
      "file": "cormorant-garamond-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "cormorant-garamond-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+20-7E, U+A0-B4, U+B6-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1FA-1FB, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF"
    },
    {
      "file": "cormorant-garamond-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+2D8-2D9, U+2DB, U+30D, U+324, U+34F, U+358, U+394, U+3A9, U+3BC, U+3C0, U+E3F, U+2000-2001, U+2003-2008, U+200A, U+200C-200D, U+2015, U+2021, U+2027-2029, U+2030, U+2042-2043, U+205F-2060, U+2063, U+2070, U+2074-207A, U+207D-2089, U+208D-208E, U+2117, U+2120, U+212E, U+215B-215E, U+2190, U+2192, U+2194-2199, U+2202, U+2205, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA-25CB, U+25CF, U+25E6, U+25FB-25FC, U+261C, U+261E, U+263A, U+2766, U+2B1B-2B1C, U+3000, U+FFF9-FFFB"
    },
    {
      "file": "cormorant-garamond-cyrillic-wght-italic.woff2",
      "style": "italic",
      "weight": "300 700",
      "range": "U+0, U+D, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "cormorant-garamond-cyrillic-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "300 700",
      "range": "U+0, U+D, U+20, U+A0, U+462-463, U+46A-46B, U+472-475, U+48A-48F, U+492-4A5, U+4A8-4AF, U+4B2-4FF, U+510-513, U+51A-51D, U+524-529, U+52E-52F, U+20B4"
    },
    {
      "file": "cormorant-garamond-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "300 700",
      "range": "U+0, U+D, U+20, U+A0, U+100-130, U+132-151, U+154-17F, U+18F, U+192, U+197, U+1A0-1A1, U+1AF-1B0, U+1CD-1DC, U+1E2-1E3, U+1E6-1EB, U+1F8-21B, U+232-233, U+237, U+244, U+251, U+259, U+261, U+268, U+289, U+2BC, U+2BE-2BF, U+2C7, U+2CA-2CB, U+2DD, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323, U+326-328, U+32D-32E, U+331, U+1E0C-1E0F, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E30-1E31, U+1E36-1E3B, U+1E3E-1E4B, U+1E5A-1E63, U+1E6C-1E6F, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A4, U+20A6-20A7, U+20AA-20AB, U+20AE, U+20B1-20B2, U+20B4-20B5, U+20B8-20BA, U+20BD, U+2113, U+A729, U+A78B-A78C"
    },
    {
      "file": "cormorant-garamond-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "300 700",
      "range": "U+0, U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "cormorant-garamond-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "300 700",
      "range": "U+0, U+D, U+20-7E, U+A0-B4, U+B6-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1FA-1FB, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF"
    },
    {
      "file": "cormorant-garamond-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "300 700",
      "range": "U+2D8-2D9, U+2DB, U+30D, U+324, U+34F, U+358, U+394, U+3A9, U+3BC, U+3C0, U+E3F, U+2000-2001, U+2003-2008, U+200A, U+200C-200D, U+2021, U+2027-2029, U+2030, U+2042-2043, U+205F-2060, U+2063, U+2070, U+2074-207A, U+207D-2089, U+208D-208E, U+2117, U+2120, U+212E, U+215B-215E, U+2190, U+2192, U+2194-2199, U+2202, U+2205, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA-25CB, U+25CF, U+25E6, U+25FB-25FC, U+261C, U+261E, U+263A, U+2766, U+2B1B-2B1C, U+3000, U+FB00-FB06, U+FFF9-FFFB"
    }
  ],
  "DM Sans": [
    {
      "file": "dm-sans-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 1000",
      "range": "U+D, U+20, U+A0, U+100-107, U+10A-11B, U+11E-123, U+126-130, U+132-133, U+136-137, U+139-148, U+14A-151, U+154-15B, U+15E-165, U+168-17E, U+18F, U+192, U+1FC-1FD, U+218-21B, U+237, U+259, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+1EF8-1EF9, U+2020, U+20A8, U+20B9-20BA, U+20BD, U+2113"
    },
    {
      "file": "dm-sans-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "100 1000",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "dm-sans-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "100 1000",
      "range": "U+2D8-2D9, U+2DB, U+312, U+3C0, U+1EBC-1EBD, U+2021, U+2030, U+2074, U+2126, U+212E, U+2190, U+2192, U+2194-2199, U+2202, U+2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+FB01-FB02"
    },
    {
      "file": "dm-sans-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 1000",
      "range": "U+D, U+20, U+A0, U+100-107, U+10A-11B, U+11E-123, U+126-130, U+132-133, U+136-137, U+139-148, U+14A-151, U+154-15B, U+15E-165, U+168-17E, U+18F, U+192, U+1FC-1FD, U+218-21B, U+237, U+259, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+1EF8-1EF9, U+2020, U+20A8, U+20B9-20BA, U+20BD, U+2113"
    },
    {
      "file": "dm-sans-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "100 1000",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "dm-sans-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "100 1000",
      "range": "U+2D8-2D9, U+2DB, U+312, U+3C0, U+1EBC-1EBD, U+2021, U+2030, U+2074, U+2126, U+212E, U+2190, U+2192, U+2194-2199, U+2202, U+2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+FB01-FB02"
    }
  ],
  "EB Garamond": [
    {
      "file": "eb-garamond-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "eb-garamond-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+462-463, U+46A-46B, U+470, U+472-477, U+48A-48F, U+492-4AF, U+4B2-4FF, U+510-513, U+51A-51D, U+524-529, U+52E-52F, U+20B4"
    },
    {
      "file": "eb-garamond-greek-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+374-375, U+37A, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3CF, U+3D1-3D7, U+3D9, U+3DB-3DD, U+3E1, U+3F0-3F2, U+3F9, U+3FB"
    },
    {
      "file": "eb-garamond-greek-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+1F00-1F15, U+1F18-1F1D, U+1F20-1F45, U+1F48-1F4D, U+1F50-1F57, U+1F59, U+1F5B, U+1F5D, U+1F5F-1F7D, U+1F80-1FB4, U+1FB6-1FC4, U+1FC6-1FD3, U+1FD6-1FDB, U+1FDD-1FEF, U+1FF2-1FF4, U+1FF6-1FFE"
    },
    {
      "file": "eb-garamond-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+100-130, U+132-151, U+154-2BA, U+2BC-2BF, U+2C4, U+2C7-2CC, U+2CE-2D1, U+2DD-2DE, U+2E0-2E3, U+2F7, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323-326, U+328-329, U+32D-32E, U+330-331, U+1D00-1D02, U+1D04-1D07, U+1D0A-1D0D, U+1D0F, U+1D18, U+1D1B-1D1C, U+1D20-1D22, U+1D26-1D2A, U+1D2C-1D2E, U+1D30-1D31, U+1D33-1D3A, U+1D3C, U+1D3E-1D43, U+1D47-1D4A, U+1D4D, U+1D4F-1D52, U+1D56-1D58, U+1D5B, U+1D61-1D65, U+1D6A, U+1D9C, U+1D9E, U+1DA0, U+1DBB, U+1DBE, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A1, U+20A3-20A9, U+20AB, U+20AD-20AE, U+20B1-20B2, U+20B4-20B5, U+20B8-20BA, U+20BC-20BD, U+2113, U+2C60-2C7F, U+A726-A731, U+A742-A743, U+A749, U+A751, U+A753, U+A757, U+A759, U+A76B, U+A78D-A78E, U+A7AA, U+A7FB-A7FF"
    },
    {
      "file": "eb-garamond-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+329, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "eb-garamond-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+0, U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+329, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    },
    {
      "file": "eb-garamond-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+2CD, U+2D8-2D9, U+2DB, U+305, U+30D-30E, U+310, U+312-31A, U+31C-322, U+32A-32C, U+32F, U+332-33E, U+340-345, U+351, U+353, U+357, U+35D, U+361, U+364, U+1DC4, U+1DD3, U+2000-2001, U+2003-2008, U+200A, U+200C-200F, U+2015-2016, U+2021, U+2024-2025, U+2027, U+202A, U+2030, U+2034-2037, U+203C-203E, U+2047-2049, U+204B, U+204E, U+2057, U+2060, U+2070-2071, U+2074-208E, U+2090-209C, U+2100-2101, U+2103, U+2105-2106, U+2109, U+210E, U+2112, U+211E-2120, U+2123, U+2126-2127, U+212A-212B, U+212E, U+2139, U+214B, U+2150, U+2153-2154, U+215B-215E, U+2160-217F, U+2190, U+2192, U+2194-219B, U+219E-21A2, U+21AE, U+21D0-21D3, U+21DA-21DB, U+2202, U+2205-2207, U+220F-2211, U+2213, U+2216, U+2219-221A, U+221E, U+2223-2226, U+222B, U+2236, U+223C, U+2241, U+2248, U+2260, U+2264-2265, U+226A-226B, U+226E-226F, U+22C5, U+22EF, U+2303, U+2329-232A, U+2474-24B5, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA, U+25E6, U+2619, U+261C-261E, U+267E, U+270A-270C, U+2753, U+2757, U+2766-2767, U+27E8-27EB, U+2A74-2A76, U+2B45-2B46, U+2E18, U+2E22-2E25, U+2E28-2E29, U+2E2E, U+2E3A-2E3B, U+3003, U+3008-300B, U+E001-E002, U+E8BF, U+F6BE, U+FB00-FB06, U+1F1E6-1F1FF, U+1F44C-1F44D"
    },
    {
      "file": "eb-garamond-cyrillic-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "eb-garamond-cyrillic-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+462-463, U+46A-46B, U+470, U+472-477, U+48A-48F, U+492-4AF, U+4B2-4FF, U+510-513, U+51A-51D, U+524-529, U+52E-52F, U+20B4"
    },
    {
      "file": "eb-garamond-greek-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+374-375, U+37A, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3D7, U+3DC, U+3F0-3F1, U+3F9"
    },
    {
      "file": "eb-garamond-greek-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+1F00-1F15, U+1F18-1F1D, U+1F20-1F45, U+1F48-1F4D, U+1F50-1F57, U+1F59, U+1F5B, U+1F5D, U+1F5F-1F7D, U+1F80-1FB4, U+1FB6-1FC4, U+1FC6-1FD3, U+1FD6-1FDB, U+1FDD-1FEF, U+1FF2-1FF4, U+1FF6-1FFE"
    },
    {
      "file": "eb-garamond-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+100-130, U+132-151, U+154-250, U+254, U+256, U+258-25C, U+25F, U+263, U+270, U+275-276, U+28A, U+292, U+2B0-2B3, U+2B7-2BA, U+2BC-2BF, U+2C4, U+2C7-2CC, U+2CE-2D1, U+2DD-2DE, U+2E0-2E3, U+2F7, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323-326, U+328-329, U+32D-32E, U+330-331, U+1D02, U+1D2C-1D2E, U+1D30-1D31, U+1D33-1D3A, U+1D3C, U+1D3E-1D43, U+1D47-1D4A, U+1D4D, U+1D4F-1D52, U+1D56-1D58, U+1D5B, U+1D61-1D65, U+1D68, U+1D6A, U+1D9C, U+1D9E, U+1DA0, U+1DBB, U+1DBE, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A1, U+20A3-20A9, U+20AB, U+20AD-20AE, U+20B1-20B2, U+20B4-20B5, U+20B8-20BA, U+20BC-20BD, U+2113, U+2C60-2C7F, U+A726-A731, U+A742-A743, U+A749, U+A751, U+A753, U+A757, U+A759, U+A76B, U+A78D-A78E, U+A7AA, U+A7FB-A7FF"
    },
    {
      "file": "eb-garamond-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+329, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "eb-garamond-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+0, U+D, U+20-7E, U+A0-B1, U+B4-B8, U+BA-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+329, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
    },
    {
      "file": "eb-garamond-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "400 800",
      "range": "U+2CD, U+2D8-2D9, U+2DB, U+305, U+30D-30E, U+310, U+312-31A, U+31C-322, U+32A-32C, U+32F, U+332-33E, U+340-345, U+351, U+353, U+357, U+35D, U+361, U+364, U+1DC4, U+1DD3, U+2000-2001, U+2003-2008, U+200A, U+200C-200F, U+2015-2017, U+2021, U+2024-2025, U+202A, U+2030, U+2034-2037, U+203C-203E, U+2047-2049, U+204B, U+204E, U+2057, U+2060, U+2071, U+207A-208E, U+2090-209C, U+2100-2101, U+2103, U+2105-2106, U+2109, U+210E, U+2112, U+211E-2120, U+2123, U+2126-2127, U+212A-212B, U+212E, U+2139, U+214B, U+2150, U+2153-2154, U+215B-215E, U+2160-217F, U+2190, U+2192, U+2194-219B, U+219E-21A2, U+21AE, U+21D0-21D3, U+21DA-21DD, U+2202, U+2205-2207, U+220F-2211, U+2213, U+2216, U+2219-221A, U+221E, U+2223-2226, U+222B, U+2236, U+223C, U+2241, U+2248, U+2260, U+2264-2265, U+226A-226B, U+226E-226F, U+22C5, U+22EF, U+2303, U+2329-232A, U+2474-24B5, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA, U+25E6, U+2619, U+261C-261E, U+267E, U+270A-270C, U+2753, U+2757, U+2766-2767, U+27E8-27EB, U+2A74-2A76, U+2B45-2B46, U+2E18, U+2E22-2E25, U+2E28-2E29, U+2E2E, U+2E3A-2E3B, U+3003, U+3008-300B, U+E001-E002, U+F6BE, U+FB00-FB06, U+1F1E6-1F1FF, U+1F44C-1F44D"
    }
  ],
  "Figtree": [
    {
      "file": "figtree-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "300 900",
      "range": "U+D, U+20, U+A0, U+100-113, U+116-127, U+12A-12B, U+12E-130, U+132-137, U+139-13E, U+141-148, U+14A-14D, U+150-151, U+154-161, U+164-165, U+16A-17E, U+1CD-1CE, U+218-21B, U+237, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+2020, U+20B9"
    },
    {
      "file": "figtree-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "300 900",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "figtree-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "300 900",
      "range": "U+2D8-2D9, U+2DB, U+312, U+2021, U+2070, U+2074-2079, U+2080-2089, U+215B-215E, U+2190, U+2192, U+2196-2199, U+2260, U+2264-2265"
    },
    {
      "file": "figtree-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "300 900",
      "range": "U+D, U+20, U+A0, U+100-113, U+116-127, U+12A-12B, U+12E-130, U+132-137, U+139-13E, U+141-148, U+14A-14D, U+150-151, U+154-161, U+164-165, U+16A-17E, U+1CD-1CE, U+218-21B, U+237, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+2020, U+20B9"
    },
    {
      "file": "figtree-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "300 900",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "figtree-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "300 900",
      "range": "U+2D8-2D9, U+2DB, U+312, U+2021, U+2070, U+2074-2079, U+2080-2089, U+215B-215E, U+2190, U+2192, U+2196-2199, U+2260, U+2264-2265"
    }
  ],
  "Fraunces": [
    {
      "file": "fraunces-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1D9-1DA, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+2B9-2BA, U+2BC, U+2C7, U+2DD, U+300-301, U+303-304, U+306-308, U+30B-30C, U+30F, U+311, U+31B, U+326, U+328, U+32E, U+331, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E37, U+1E3A-1E3B, U+1E42-1E43, U+1E46-1E49, U+1E4C-1E53, U+1E5A-1E5B, U+1E5E-1E5F, U+1E62-1E65, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A3-20A4, U+20A6-20A7, U+20A9, U+20AB, U+20AD, U+20B1-20B2, U+20B5, U+20B9-20BA, U+20BC-20BD"
    },
    {
      "file": "fraunces-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308, U+31B, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "fraunces-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20-7E, U+A0-FF, U+131, U+152-153, U+1FA-1FB, U+22A-22D, U+2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA4-1EA7, U+1EAA-1EAB, U+1EBE-1EC1, U+1EC4-1EC5, U+1ED0-1ED3, U+1ED6-1ED7, U+2010, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215"
    },
    {
      "file": "fraunces-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+2D8-2D9, U+2DB, U+312, U+315, U+324, U+2021, U+2030, U+2052, U+2070, U+2074, U+2116, U+2219, U+2248, U+2260, U+2264-2265, U+27E8-27E9, U+E132-E133, U+FB00-FB04"
    },
    {
      "file": "fraunces-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1D9-1DA, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+2B9-2BA, U+2BC, U+2C7, U+2DD, U+300-301, U+303-304, U+306-308, U+30B-30C, U+30F, U+311, U+31B, U+323, U+326, U+328, U+32E, U+331, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E37, U+1E3A-1E3B, U+1E42-1E43, U+1E46-1E49, U+1E4C-1E53, U+1E5A-1E5B, U+1E5E-1E5F, U+1E62-1E65, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A3-20A4, U+20A6-20A7, U+20A9, U+20AB, U+20AD, U+20B1-20B2, U+20B5, U+20B9-20BA, U+20BC-20BD"
    },
    {
      "file": "fraunces-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "fraunces-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20-7E, U+A0-FF, U+131, U+152-153, U+1FA-1FB, U+22A-22D, U+2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EA7, U+1EAA-1EAD, U+1EB8-1EB9, U+1EBE-1EC1, U+1EC4-1EC7, U+1ECC-1ECD, U+1ED0-1ED3, U+1ED6-1ED9, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215"
    },
    {
      "file": "fraunces-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+2D8-2D9, U+2DB, U+312, U+315, U+324, U+2021, U+2030, U+2052, U+2070, U+2074, U+2116, U+2219, U+2248, U+2260, U+2264-2265, U+27E8-27E9, U+E132-E133, U+FB00-FB04"
    }
  ],
  "Geist": [
    {
      "file": "geist-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "geist-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+462-463, U+46A-46B, U+472-475, U+492-493, U+496-497, U+49A-49B, U+4A2-4A3, U+4AE-4AF, U+4B2-4B3, U+4B6-4B7, U+4BA-4BB, U+4C0, U+4CF, U+4D8-4D9, U+4E2-4E3, U+4E8-4E9, U+4EE-4EF, U+20B4"
    },
    {
      "file": "geist-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+100-113, U+116-12B, U+12E-130, U+132-137, U+139-13E, U+141-148, U+14A-14D, U+150-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1CD-1CE, U+1E4-1E9, U+218-21B, U+237, U+259, U+2B9, U+2BC, U+2C7-2C8, U+2DD, U+300-301, U+303-304, U+306-30C, U+31B, U+323, U+326-328, U+1E20-1E21, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20AA, U+20B1, U+20B4, U+20B9, U+20BD, U+A78B-A78C"
    },
    {
      "file": "geist-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9"
    },
    {
      "file": "geist-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-309, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212"
    },
    {
      "file": "geist-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+2D8-2D9, U+2DB, U+312, U+335-338, U+39B, U+3A9, U+3BB-3BC, U+3C0, U+3C9, U+E3F, U+2021, U+2028-2029, U+2030, U+2070, U+2074-2079, U+2080-2089, U+2117, U+2153-2155, U+215B-215E, U+2190, U+2192, U+2194-2199, U+219D, U+21A9-21AA, U+21B0-21B1, U+21B3-21B5, U+21E4-21E5, U+21E7, U+2202, U+2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2236, U+2248, U+2260, U+2264-2265, U+2460-2468, U+24EA, U+24FF, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25CA-25CC, U+25CF, U+2639-263A, U+2776-277E, U+3003, U+301C, U+F8FF, U+FB01-FB02"
    }
  ],
  "Inter": [
    {
      "file": "inter-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "inter-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+460-479, U+480-48F, U+492-49D, U+4A0-4AF, U+4B2-4FF, U+52F, U+20B4, U+2DFF, U+A69F"
    },
    {
      "file": "inter-greek-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+374-376, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3D7, U+3DC-3DD, U+3F0-3F6, U+3F9-3FA, U+3FC-3FF"
    },
    {
      "file": "inter-greek-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+1F00-1F15, U+1F18-1F1D, U+1F20-1F45, U+1F48-1F4D, U+1F50-1F57, U+1F59, U+1F5B, U+1F5D, U+1F5F-1F7D, U+1F80-1FB4, U+1FB6-1FC4, U+1FC6-1FD3, U+1FD6-1FDB, U+1FDD-1FEF, U+1FF2-1FF4, U+1FF6-1FFE"
    },
    {
      "file": "inter-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-1C3, U+1C5-254, U+256-27B, U+27E-284, U+286-290, U+292-2A4, U+2A6-2BA, U+2BC-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-301, U+303-304, U+306-309, U+30C, U+30F, U+31B, U+323, U+326, U+328, U+1D00, U+1D0D, U+1D1B, U+1D43, U+1D47-1D49, U+1D4D, U+1D4F-1D50, U+1D52, U+1D56-1D58, U+1D5B, U+1D62-1D65, U+1D9C, U+1DA0, U+1DBB, U+1DBF, U+1E00-1E9B, U+1E9D-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20AF, U+20B1-20B5, U+20B8-20BA, U+20BC-20BF, U+2113, U+2C7C, U+2C7F, U+A7FF"
    },
    {
      "file": "inter-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "inter-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+0, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF"
    },
    {
      "file": "inter-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+2CD, U+2D8-2D9, U+2DB, U+313, U+315, U+32C, U+337-338, U+342-343, U+346-36F, U+E3F, U+1DC0-1DF5, U+1DFC-1DFF, U+2000-2001, U+2003-2008, U+200A, U+2015-2017, U+201B, U+201F, U+2021, U+2023-2025, U+2027, U+2030-2031, U+2034-2038, U+203B-2043, U+2045-2055, U+2057, U+205F, U+2070-2071, U+2074-208E, U+2090-209C, U+20DB-20DE, U+20E8, U+20F0, U+2100-2101, U+2103, U+2105-2106, U+2109, U+2117, U+211E-2121, U+2126, U+212A-212B, U+212E, U+2132, U+213B, U+214D, U+2150-217F, U+2183-2186, U+2189, U+2190, U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B1, U+21B3-21B5, U+21BA-21BB, U+21D0, U+21D2, U+21D4, U+21DE-21DF, U+21E4-21E5, U+21E7, U+21EA, U+2202, U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2236, U+2248, U+2260, U+2264-2265, U+2295-2298, U+2303-2305, U+2318, U+2325-2327, U+232B, U+2380, U+2387, U+238B, U+23CE-23CF, U+2423, U+2460-2468, U+24B6-24CF, U+24EA, U+25A0-25A2, U+25AA, U+25B2-25B3, U+25B6-25B7, U+25BA-25BD, U+25C0-25C1, U+25C4-25C7, U+25CA-25CB, U+25CF, U+25E6, U+25EF, U+2600, U+2605-2606, U+263C, U+2661, U+2665, U+26A0, U+2713, U+2717, U+2756, U+2764, U+2780-2788, U+27EF, U+27F5-27FA, U+2913, U+2A38, U+2B06, U+2B12-2B13, U+2B1C, U+2B24, U+2E18, U+A92E, U+E000, U+E002-E05E, U+E06A-E0BD, U+E0C8-E0CC, U+E0DC-E0E6, U+E0F3-E0F5, U+E106, U+E109-E10A, U+E10C-E10F, U+E111-E113, U+E117-E118, U+E121-E122, U+E124, U+E12A-E15E, U+E163, U+E1C3, U+E1D2-E1DF, U+E1E1-E2DC, U+EE01-EE07, U+EE09-EE0A, U+EE0C-EE12, U+EE14, U+EE17, U+EE1D-EE45, U+EE47-EE84, U+EE87-EED6, U+EED8-EEE1, U+F6C3, U+1F12F-1F149, U+1F16A-1F16B, U+1F850, U+1F852"
    },
    {
      "file": "inter-cyrillic-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "inter-cyrillic-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+460-479, U+480-48F, U+492-49D, U+4A0-4AF, U+4B2-4FF, U+52F, U+20B4, U+2DFF, U+A69F"
    },
    {
      "file": "inter-greek-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+374-376, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3D7, U+3DC-3DD, U+3F0-3F6, U+3F9-3FA, U+3FC-3FF"
    },
    {
      "file": "inter-greek-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+1F00-1F15, U+1F18-1F1D, U+1F20-1F45, U+1F48-1F4D, U+1F50-1F57, U+1F59, U+1F5B, U+1F5D, U+1F5F-1F7D, U+1F80-1FB4, U+1FB6-1FC4, U+1FC6-1FD3, U+1FD6-1FDB, U+1FDD-1FEF, U+1FF2-1FF4, U+1FF6-1FFE"
    },
    {
      "file": "inter-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-1C3, U+1C5-254, U+256-27B, U+27E-284, U+286-290, U+292-2A4, U+2A6-2BA, U+2BC-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-301, U+303-304, U+306-309, U+30C, U+30F, U+31B, U+323, U+326, U+328, U+1D00, U+1D0D, U+1D1B, U+1D43, U+1D47-1D49, U+1D4D, U+1D4F-1D50, U+1D52, U+1D56-1D58, U+1D5B, U+1D62-1D65, U+1D9C, U+1DA0, U+1DBB, U+1DBF, U+1E00-1E9B, U+1E9D-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20AF, U+20B1-20B5, U+20B8-20BA, U+20BC-20BF, U+2113, U+2C7C, U+2C7F, U+A7FF"
    },
    {
      "file": "inter-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "inter-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+0, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF"
    },
    {
      "file": "inter-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+2CD, U+2D8-2D9, U+2DB, U+313, U+315, U+32C, U+337-338, U+342-343, U+346-36F, U+E3F, U+1DC0-1DF5, U+1DFC-1DFF, U+2000-2001, U+2003-2008, U+200A, U+2015-2017, U+201B, U+201F, U+2021, U+2023-2025, U+2027, U+2030-2031, U+2034-2038, U+203B-2043, U+2045-2055, U+2057, U+205F, U+2070-2071, U+2074-208E, U+2090-209C, U+20DB-20DE, U+20E8, U+20F0, U+2100-2101, U+2103, U+2105-2106, U+2109, U+2117, U+211E-2121, U+2126, U+212A-212B, U+212E, U+2132, U+213B, U+214D, U+2150-217F, U+2183-2186, U+2189, U+2190, U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B1, U+21B3-21B5, U+21BA-21BB, U+21D0, U+21D2, U+21D4, U+21DE-21DF, U+21E4-21E5, U+21E7, U+21EA, U+2202, U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2236, U+2248, U+2260, U+2264-2265, U+2295-2298, U+2303-2305, U+2318, U+2325-2327, U+232B, U+2380, U+2387, U+238B, U+23CE-23CF, U+2423, U+2460-2468, U+24B6-24CF, U+24EA, U+25A0-25A2, U+25AA, U+25B2-25B3, U+25B6-25B7, U+25BA-25BD, U+25C0-25C1, U+25C4-25C7, U+25CA-25CB, U+25CF, U+25E6, U+25EF, U+2600, U+2605-2606, U+263C, U+2661, U+2665, U+26A0, U+2713, U+2717, U+2756, U+2764, U+2780-2788, U+27EF, U+27F5-27FA, U+2913, U+2A38, U+2B06, U+2B12-2B13, U+2B1C, U+2B24, U+2E18, U+A92E, U+E000, U+E002-E02B, U+E04B-E05E, U+E06A-E0BD, U+E0C8-E0CC, U+E0DC-E0E6, U+E0F3-E0F5, U+E106, U+E109-E10A, U+E10C-E10F, U+E111-E113, U+E117-E118, U+E121-E122, U+E124, U+E12A-E15E, U+E163, U+E1C3, U+E1D2-E1DF, U+E1E1-E274, U+E27B-E2DC, U+EE01-EE07, U+EE09-EE0A, U+EE0C-EE12, U+EE14, U+EE17, U+EE1D-EE45, U+EE47-EE84, U+EE87-EEE1, U+F6C3, U+1F12F-1F149, U+1F16A-1F16B, U+1F850, U+1F852"
    }
  ],
  "Inter Tight": [
    {
      "file": "inter-tight-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "inter-tight-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+460-48F, U+492-49D, U+4A0-4AF, U+4B2-4FF, U+52F, U+20B4, U+2DFF, U+A69F"
    },
    {
      "file": "inter-tight-greek-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+370-377, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3E1, U+3F0-3FF"
    },
    {
      "file": "inter-tight-greek-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+1F00-1F15, U+1F18-1F1D, U+1F20-1F45, U+1F48-1F4D, U+1F50-1F57, U+1F59, U+1F5B, U+1F5D, U+1F5F-1F7D, U+1F80-1FB4, U+1FB6-1FC4, U+1FC6-1FD3, U+1FD6-1FDB, U+1FDD-1FEF, U+1FF2-1FF4, U+1FF6-1FFE"
    },
    {
      "file": "inter-tight-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-1C3, U+1C5-2BA, U+2BC-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-301, U+303-304, U+306-308, U+30B-30C, U+30F, U+311, U+31B, U+323-326, U+328-329, U+32D-32E, U+330-331, U+1D43, U+1D47-1D49, U+1D4D, U+1D4F-1D50, U+1D52, U+1D56-1D58, U+1D5B, U+1D62-1D65, U+1D9C, U+1DA0, U+1DBB, U+1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20BF, U+2113, U+2C7C, U+2C7F, U+A7FF"
    },
    {
      "file": "inter-tight-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308, U+31B, U+323, U+329, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "inter-tight-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+20-7E, U+A0-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308, U+30A, U+323, U+327, U+329, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EA7, U+1EAA-1EAD, U+1EB8-1EB9, U+1EBE-1EC1, U+1EC4-1EC7, U+1ECC-1ECD, U+1ED0-1ED3, U+1ED6-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF"
    },
    {
      "file": "inter-tight-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "100 900",
      "range": "U+2CD, U+2D8-2D9, U+2DB, U+305, U+30D-30E, U+310, U+312-31A, U+31C-31E, U+321-322, U+32A-32C, U+32F, U+332-36F, U+E3F, U+1DC0-1DF5, U+1DFC-1DFF, U+2000-2001, U+2003-2008, U+200A, U+2015-2017, U+201B, U+201F, U+2021, U+2023-2025, U+2027, U+2030-2031, U+2034-2038, U+203B-2043, U+2045-205F, U+2070-2071, U+2074-208E, U+2090-209C, U+20DB-20DE, U+20E8, U+20F0, U+2100-2101, U+2103, U+2105-2106, U+2109, U+2117, U+211E-2121, U+2123, U+2126, U+212A-212B, U+212E, U+2132, U+213B, U+214D, U+214F, U+2153, U+215A-2188, U+2190, U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B1, U+21B3-21B5, U+21BA-21BB, U+21D0, U+21D2, U+21D4, U+21DE-21DF, U+21E4-21E5, U+21E7, U+21EA, U+2202, U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+2303, U+2305, U+2318, U+2325-2327, U+232B, U+2380, U+2387, U+238B, U+23CE-23CF, U+2423, U+2460-2468, U+24B6-24CF, U+24EA, U+25A0-25A2, U+25AA, U+25B2-25B3, U+25B6-25B7, U+25BA-25BD, U+25C0-25C1, U+25C4-25C7, U+25CA-25CB, U+25CF, U+25E6, U+25EF, U+2600, U+2605-2606, U+263C, U+2661, U+2665, U+26A0, U+2713, U+2717, U+2756, U+2764, U+2780-2788, U+27EF, U+27F5-27FA, U+2B06, U+2B12-2B13, U+2B1C, U+2E18, U+A92E, U+E000, U+E002-E080, U+E093-E096, U+E0A5-E0E6, U+E0F3-E11C, U+E11E-E164, U+EE01-EE05, U+F6C3, U+FE20-FE2D, U+1F12F-1F149, U+1F16A-1F16B, U+1F850, U+1F852"
    },
    {
      "file": "inter-tight-cyrillic-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "inter-tight-cyrillic-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+460-48F, U+492-49D, U+4A0-4AF, U+4B2-4FF, U+52F, U+20B4, U+2DFF, U+A69F"
    },
    {
      "file": "inter-tight-greek-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+370-377, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3E1, U+3F0-3FF"
    },
    {
      "file": "inter-tight-greek-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+1F00-1F15, U+1F18-1F1D, U+1F20-1F45, U+1F48-1F4D, U+1F50-1F57, U+1F59, U+1F5B, U+1F5D, U+1F5F-1F7D, U+1F80-1FB4, U+1FB6-1FC4, U+1FC6-1FD3, U+1FD6-1FDB, U+1FDD-1FEF, U+1FF2-1FF4, U+1FF6-1FFE"
    },
    {
      "file": "inter-tight-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-1C3, U+1C5-2BA, U+2BC-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-301, U+303-304, U+306-308, U+30B-30C, U+30F, U+311, U+31B, U+323-326, U+328-329, U+32D-32E, U+330-331, U+1D43, U+1D47-1D49, U+1D4D, U+1D4F-1D50, U+1D52, U+1D56-1D58, U+1D5B, U+1D62-1D65, U+1D9C, U+1DA0, U+1DBB, U+1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20BF, U+2113, U+2C7C, U+2C7F, U+A7FF"
    },
    {
      "file": "inter-tight-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308, U+31B, U+323, U+329, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "inter-tight-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+20-7E, U+A0-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1DE-1DF, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308, U+30A, U+323, U+327, U+329, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EA7, U+1EAA-1EAD, U+1EB8-1EB9, U+1EBE-1EC1, U+1EC4-1EC7, U+1ECC-1ECD, U+1ED0-1ED3, U+1ED6-1ED9, U+2002, U+2009, U+200B, U+2010-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+202F, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+FEFF"
    },
    {
      "file": "inter-tight-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "100 900",
      "range": "U+2CD, U+2D8-2D9, U+2DB, U+305, U+30D-30E, U+310, U+312-31A, U+31C-31E, U+321-322, U+32A-32C, U+32F, U+332-36F, U+E3F, U+1DC0-1DF5, U+1DFC-1DFF, U+2000-2001, U+2003-2008, U+200A, U+2015-2017, U+201B, U+201F, U+2021, U+2023-2025, U+2027, U+2030-2031, U+2034-2038, U+203B-2043, U+2045-205F, U+2070-2071, U+2074-208E, U+2090-209C, U+20DB-20DE, U+20E8, U+20F0, U+2100-2101, U+2103, U+2105-2106, U+2109, U+2117, U+211E-2121, U+2123, U+2126, U+212A-212B, U+212E, U+2132, U+213B, U+214D, U+214F, U+2153, U+215A-2188, U+2190, U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B1, U+21B3-21B5, U+21BA-21BB, U+21D0, U+21D2, U+21D4, U+21DE-21DF, U+21E4-21E5, U+21E7, U+21EA, U+2202, U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+2303, U+2305, U+2318, U+2325-2327, U+232B, U+2380, U+2387, U+238B, U+23CE-23CF, U+2423, U+2460-2468, U+24B6-24CF, U+24EA, U+25A0-25A2, U+25AA, U+25B2-25B3, U+25B6-25B7, U+25BA-25BD, U+25C0-25C1, U+25C4-25C7, U+25CA-25CB, U+25CF, U+25E6, U+25EF, U+2600, U+2605-2606, U+263C, U+2661, U+2665, U+26A0, U+2713, U+2717, U+2756, U+2764, U+2780-2788, U+27EF, U+27F5-27FA, U+2B06, U+2B12-2B13, U+2B1C, U+2E18, U+A92E, U+E000, U+E002-E080, U+E093-E096, U+E0A5-E0E6, U+E0F3-E11C, U+E11E-E164, U+EE01-EE05, U+F6C3, U+FE20-FE2D, U+1F12F-1F149, U+1F16A-1F16B, U+1F850, U+1F852"
    }
  ],
  "JetBrains Mono": [
    {
      "file": "jetbrains-mono-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+301, U+401-40C, U+40E-44F, U+451-45C, U+45E-45F, U+490-491, U+2116"
    },
    {
      "file": "jetbrains-mono-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+4AE-4AF, U+4E8-4E9"
    },
    {
      "file": "jetbrains-mono-greek-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+374-375, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3CF, U+3D7"
    },
    {
      "file": "jetbrains-mono-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+100-130, U+134-151, U+154-17F, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1CD-1CE, U+1E6-1E7, U+1EA-1EB, U+1F4-1F5, U+1FC-1FF, U+218-21B, U+232-233, U+237, U+259, U+2B9-2BA, U+2BC, U+2C7, U+2C9, U+2DD, U+2F3, U+2F7, U+300-301, U+303-304, U+306-30C, U+31B, U+323, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20AB, U+20AE, U+20BD, U+20BF, U+2113"
    },
    {
      "file": "jetbrains-mono-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "jetbrains-mono-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-309, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2010, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF"
    },
    {
      "file": "jetbrains-mono-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "100 800",
      "range": "U+2D8-2D9, U+2DB, U+30F, U+312, U+325, U+336, U+338, U+2021, U+2024, U+2030, U+2070, U+2074-207A, U+2080-2089, U+2115, U+212E, U+2190, U+2192, U+2194-2199, U+21E7, U+2200, U+2202-2203, U+2208-2209, U+220B-220C, U+220F-2211, U+2218-221A, U+221E, U+2223, U+2225, U+2227-2228, U+222B, U+2237, U+223C, U+2248-2249, U+2260-2261, U+2264-2265, U+2282-2287, U+2302-2305, U+2318, U+2325, U+2374, U+23FB-23FE, U+2500-25A1, U+25AA-25AB, U+25B2-25C7, U+25CA, U+25CC, U+25CE-25CF, U+25D4-25D5, U+25E7-25EB, U+25EF, U+26A0-26A1, U+2715, U+276E-2771, U+27E8-27E9, U+27F5-27F7, U+2B58, U+E0A0-E0A2, U+E0B0-E0B3"
    },
    {
      "file": "jetbrains-mono-cyrillic-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+301, U+401-40C, U+40E-44F, U+451-45C, U+45E-45F, U+490-491, U+2116"
    },
    {
      "file": "jetbrains-mono-cyrillic-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+4AE-4AF, U+4E8-4E9"
    },
    {
      "file": "jetbrains-mono-greek-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+374-375, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3CF, U+3D7"
    },
    {
      "file": "jetbrains-mono-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+100-130, U+134-151, U+154-17F, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1CD-1CE, U+1E6-1E7, U+1EA-1EB, U+1F4-1F5, U+1FC-1FF, U+218-21B, U+232-233, U+237, U+259, U+2B9-2BA, U+2BC, U+2C7, U+2C9, U+2DD, U+2F3, U+2F7, U+300-301, U+303-304, U+306-30C, U+31B, U+323, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20AB, U+20AE, U+20BD, U+20BF, U+2113"
    },
    {
      "file": "jetbrains-mono-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "jetbrains-mono-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-309, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2010, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF"
    },
    {
      "file": "jetbrains-mono-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "100 800",
      "range": "U+2D8-2D9, U+2DB, U+30F, U+312, U+325, U+336, U+338, U+2021, U+2024, U+2030, U+2070, U+2074-207A, U+2080-2089, U+2115, U+212E, U+2190, U+2192, U+2194-2199, U+21E7, U+2200, U+2202-2203, U+2208-2209, U+220B-220C, U+220F-2211, U+2218-221A, U+221E, U+2223, U+2225, U+2227-2228, U+222B, U+2237, U+223C, U+2248-2249, U+2260-2261, U+2264-2265, U+2282-2287, U+2302-2305, U+2318, U+2325, U+2374, U+23FB-23FE, U+2500-25A1, U+25AA-25AB, U+25B2-25C7, U+25CA, U+25CC, U+25CE-25CF, U+25D4-25D5, U+25E7-25EB, U+25EF, U+26A0-26A1, U+2715, U+276E-2771, U+27E8-27E9, U+27F5-27F7, U+2B58, U+E0A0-E0A2, U+E0B0-E0B3"
    }
  ],
  "Karla": [
    {
      "file": "karla-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+100-107, U+10A-113, U+116-11B, U+11E-123, U+126-127, U+12A-12B, U+12E-130, U+132-133, U+136-137, U+139-13E, U+141-148, U+14A-14D, U+150-151, U+154-15B, U+15E-167, U+16A-17E, U+192, U+218-21B, U+237, U+2BC, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+2020, U+20A8"
    },
    {
      "file": "karla-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2BC, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215"
    },
    {
      "file": "karla-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+2D8-2D9, U+2DB, U+312, U+394, U+3A9, U+3BC, U+3C0, U+2021, U+2030, U+2070, U+2074-2079, U+2080-2089, U+215B-215E, U+2202, U+2205, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+FB01-FB02"
    },
    {
      "file": "karla-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+100-107, U+10A-113, U+116-11B, U+11E-123, U+126-127, U+12A-12B, U+12E-130, U+132-133, U+136-137, U+139-13E, U+141-148, U+14A-14D, U+150-151, U+154-15B, U+15E-167, U+16A-17E, U+192, U+218-21B, U+237, U+2BC, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+2020, U+20A8"
    },
    {
      "file": "karla-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+2BC, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215"
    },
    {
      "file": "karla-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+2D8-2D9, U+2DB, U+312, U+394, U+3A9, U+3BC, U+3C0, U+2021, U+2030, U+2070, U+2074-2079, U+2080-2089, U+215B-215E, U+2202, U+2205, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+FB01-FB02"
    }
  ],
  "Manrope": [
    {
      "file": "manrope-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+400-45F, U+490-491, U+2116"
    },
    {
      "file": "manrope-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+4AE-4AF, U+4BA-4BB, U+4E8-4E9, U+20B4"
    },
    {
      "file": "manrope-greek-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+374-375, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3CE"
    },
    {
      "file": "manrope-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+100-113, U+116-12B, U+12E-130, U+134-137, U+139-13E, U+141-148, U+14A-14D, U+150-151, U+154-17E, U+192, U+1A0-1A1, U+1AF-1B0, U+218-21B, U+259, U+2C7, U+2DD, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20A3, U+20A9-20AB, U+20AE, U+20B1, U+20B4, U+20B9-20BA, U+20BD, U+20BF"
    },
    {
      "file": "manrope-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "manrope-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+2011, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "manrope-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+2D8-2D9, U+2DB, U+201F, U+2021, U+2030, U+2060, U+2070, U+2074-2079, U+2080-2089, U+2190, U+2192, U+21B5, U+2202, U+2205, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+E001-E003, U+E007-E009, U+FB01-FB02"
    }
  ],
  "Playfair Display": [
    {
      "file": "playfair-display-cyrillic-wght-normal.woff2",
      "style": "normal",
      "weight": "400 900",
      "range": "U+0, U+D, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "playfair-display-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "400 900",
      "range": "U+0, U+D, U+20, U+A0, U+100-130, U+132-151, U+154-17F, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1B7, U+1CD-1CE, U+1D3-1D4, U+1E4-1E9, U+1EE-1EF, U+1F4-1F5, U+1FE-1FF, U+218-21B, U+21E-21F, U+237, U+259, U+292, U+2BC, U+2C7, U+2DD, U+300-301, U+303-304, U+306-30C, U+323, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20B9"
    },
    {
      "file": "playfair-display-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "400 900",
      "range": "U+0, U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+323, U+1EA0-1EF9"
    },
    {
      "file": "playfair-display-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "400 900",
      "range": "U+0, U+D, U+20-7E, U+A0-B4, U+B6-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-309, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2009, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212"
    },
    {
      "file": "playfair-display-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "400 900",
      "range": "U+2D8-2D9, U+2DB, U+335, U+337-338, U+394, U+3A9, U+3BC, U+3C0, U+462-463, U+46A-46B, U+492-493, U+496-497, U+49A-49B, U+4A2-4A3, U+4AE-4AF, U+4BA-4BB, U+4C9-4CA, U+4D8-4D9, U+4E8-4E9, U+2010, U+2021, U+2030, U+2052, U+2105, U+212A-212B, U+2153-2154, U+2190, U+2192, U+2194, U+2196-2199, U+2202, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25A0-25A1, U+25CA, U+FB01-FB02"
    },
    {
      "file": "playfair-display-cyrillic-wght-italic.woff2",
      "style": "italic",
      "weight": "400 900",
      "range": "U+0, U+D, U+20, U+A0, U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116"
    },
    {
      "file": "playfair-display-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "400 900",
      "range": "U+0, U+D, U+20, U+A0, U+100-130, U+132-151, U+154-17F, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1B7, U+1CD-1CE, U+1D3-1D4, U+1E4-1E9, U+1EE-1EF, U+1F4-1F5, U+1FE-1FF, U+218-21B, U+21E-21F, U+237, U+259, U+292, U+2BC, U+2C7, U+2DD, U+300-301, U+303-304, U+306-30C, U+323, U+326-328, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20B9"
    },
    {
      "file": "playfair-display-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "400 900",
      "range": "U+0, U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+323, U+1EA0-1EF9"
    },
    {
      "file": "playfair-display-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "400 900",
      "range": "U+0, U+D, U+20-7E, U+A0-B4, U+B6-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-309, U+323, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2009, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212"
    },
    {
      "file": "playfair-display-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "400 900",
      "range": "U+2D8-2D9, U+2DB, U+335, U+337-338, U+394, U+3A9, U+3BC, U+3C0, U+462-463, U+46A-46B, U+492-493, U+496-497, U+49A-49B, U+4A2-4A3, U+4AE-4AF, U+4BA-4BB, U+4C9-4CA, U+4D8-4D9, U+4E8-4E9, U+2010, U+2021, U+2030, U+2052, U+2105, U+212A-212B, U+2153-2154, U+2190, U+2192, U+2194, U+2196-2199, U+2202, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25A0-25A1, U+25CA, U+FB01-FB02"
    }
  ],
  "Plus Jakarta Sans": [
    {
      "file": "plus-jakarta-sans-cyrillic-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+20B4"
    },
    {
      "file": "plus-jakarta-sans-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+2C7, U+2DD, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323, U+326, U+328, U+32E, U+331, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E37, U+1E3A-1E3B, U+1E42-1E49, U+1E4C-1E53, U+1E5A-1E5B, U+1E5E-1E69, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A3-20A4, U+20A6-20AB, U+20AD-20AE, U+20B1-20B5, U+20B8-20BA, U+20BC-20BF, U+2113"
    },
    {
      "file": "plus-jakarta-sans-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "plus-jakarta-sans-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1FA-1FB, U+22A-22D, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "plus-jakarta-sans-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "200 800",
      "range": "U+2D8-2D9, U+2DB, U+312, U+324, U+394, U+3A9, U+3C0, U+E3F, U+2003, U+2007-2008, U+200A, U+2010, U+2012, U+2015, U+2021, U+2030, U+2070, U+2074-207E, U+2080-208E, U+2116, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190, U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B3, U+2202, U+2205-2206, U+220F, U+2211, U+2219-221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA-25CB, U+25CF, U+2605-2606, U+2B0E, U+2B10, U+FB01-FB02"
    },
    {
      "file": "plus-jakarta-sans-cyrillic-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+20B4"
    },
    {
      "file": "plus-jakarta-sans-latin-ext-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+100-130, U+132-148, U+14A-151, U+154-17E, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1CC, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+259, U+2C7, U+2DD, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323, U+326, U+328, U+32E, U+331, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E37, U+1E3A-1E3B, U+1E42-1E49, U+1E4C-1E53, U+1E5A-1E5B, U+1E5E-1E69, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A3-20A4, U+20A6-20AB, U+20AD-20AE, U+20B1-20B5, U+20B8-20BA, U+20BC-20BF, U+2113"
    },
    {
      "file": "plus-jakarta-sans-vietnamese-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "plus-jakarta-sans-latin-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1FA-1FB, U+22A-22D, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2002, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "plus-jakarta-sans-extra-wght-italic.woff2",
      "style": "italic",
      "weight": "200 800",
      "range": "U+2D8-2D9, U+2DB, U+312, U+324, U+394, U+3A9, U+3C0, U+E3F, U+2003, U+2007-2008, U+200A, U+2010, U+2012, U+2015, U+2021, U+2030, U+2070, U+2074-207E, U+2080-208E, U+2116, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190, U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B3, U+2202, U+2205-2206, U+220F, U+2211, U+2219-221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA-25CB, U+25CF, U+2605-2606, U+2B0E, U+2B10, U+FB01-FB02"
    }
  ],
  "Space Grotesk": [
    {
      "file": "space-grotesk-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+D, U+20, U+A0, U+100-130, U+132-151, U+154-180, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1C4-1DC, U+1E6-1E7, U+1EA-1EB, U+1FA-21B, U+22A-22D, U+230-233, U+237, U+243, U+251, U+259, U+2B9-2BA, U+2BC, U+2BE-2BF, U+2C7-2CC, U+2DD, U+300-301, U+303-304, U+306-309, U+30B-30C, U+30F, U+311, U+31B, U+323, U+326, U+328, U+32E, U+331, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E3B, U+1E42-1E49, U+1E4C-1E53, U+1E5A-1E69, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A3-20A4, U+20A6-20A7, U+20A9, U+20AB, U+20AD, U+20B1-20B2, U+20B5, U+20B9-20BA, U+20BC-20BD, U+20BF, U+2113"
    },
    {
      "file": "space-grotesk-vietnamese-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+D, U+20, U+A0, U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+300-301, U+303-304, U+306, U+308-309, U+31B, U+323, U+1EA0-1EF9, U+20AB"
    },
    {
      "file": "space-grotesk-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+1D5-1D8, U+1DB-1DC, U+1FA-1FB, U+22A-22D, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-304, U+308-30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+1EA0-1EA1, U+1EA4-1EAD, U+1EB8-1EB9, U+1EBE-1EC7, U+1ECC-1ECD, U+1ED0-1ED9, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "space-grotesk-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "300 700",
      "range": "U+2D8-2D9, U+2DB, U+312, U+324, U+335-338, U+394, U+3A9, U+3C0, U+E3F, U+2007-2008, U+200A, U+2010, U+2012, U+2015, U+2021, U+2030, U+2052, U+2070-2071, U+2074-2079, U+207D-2089, U+208D-208E, U+2094, U+2116, U+2120, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190, U+2192, U+2194-2199, U+2202, U+2205-2206, U+220F, U+2211, U+2219-221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+27E8-27E9, U+E132-E133, U+FB00-FB04"
    }
  ],
  "Syne": [
    {
      "file": "syne-greek-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+D, U+20, U+A0, U+37E, U+384-38A, U+38C, U+38E-3A1, U+3A3-3CE"
    },
    {
      "file": "syne-latin-ext-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+D, U+20, U+A0, U+100-107, U+10A-113, U+116-11B, U+11E-123, U+126-127, U+12A-12B, U+12E-130, U+132-133, U+136-137, U+139-148, U+14A-14D, U+150-151, U+154-15B, U+15E-167, U+16A-16B, U+16E-17E, U+192, U+218-21B, U+22E, U+2C7, U+2DD, U+300-304, U+306-308, U+30A-30C, U+326-328, U+1E80-1E85, U+1EF2-1EF3, U+2020"
    },
    {
      "file": "syne-latin-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+D, U+20-7E, U+A0-FF, U+131, U+152-153, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215"
    },
    {
      "file": "syne-extra-wght-normal.woff2",
      "style": "normal",
      "weight": "400 800",
      "range": "U+2D8-2D9, U+2DB, U+312, U+335-338, U+2021, U+2030, U+2074, U+2150-215E, U+2189, U+2190, U+2192, U+2194-2199, U+2202, U+2205, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA, U+F8FF, U+FB01"
    }
  ],
  "Young Serif": [
    {
      "file": "young-serif-latin-ext-400-normal.woff2",
      "style": "normal",
      "weight": "400",
      "range": "U+D, U+20, U+A0, U+100-130, U+132-151, U+154-17E, U+18F, U+192, U+19D, U+1E6-1E7, U+1EA-1EB, U+1FA-1FF, U+218-21B, U+232-233, U+237, U+259, U+272, U+2BE-2BF, U+2C7-2C8, U+2CA-2CC, U+2DD, U+300-304, U+306-308, U+30B-30C, U+323, U+326, U+328, U+32E, U+331, U+1E08-1E09, U+1E0C-1E0F, U+1E14-1E17, U+1E1C-1E1D, U+1E20-1E21, U+1E24-1E25, U+1E2A-1E2B, U+1E2E-1E2F, U+1E36-1E37, U+1E3A-1E3B, U+1E42-1E49, U+1E4C-1E53, U+1E5A-1E5B, U+1E5E-1E69, U+1E6C-1E6F, U+1E78-1E7B, U+1E80-1E85, U+1E8E-1E8F, U+1E92-1E93, U+1E97, U+1E9E, U+1EF2-1EF3, U+1EF8-1EF9, U+2020, U+2113"
    },
    {
      "file": "young-serif-latin-400-normal.woff2",
      "style": "normal",
      "weight": "400",
      "range": "U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1FA-1FB, U+2BB, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+30A, U+323, U+327, U+1E08-1E09, U+1E2E-1E2F, U+1E4C-1E4F, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2212, U+2215"
    },
    {
      "file": "young-serif-extra-400-normal.woff2",
      "style": "normal",
      "weight": "400",
      "range": "U+2D8-2D9, U+2DB, U+312, U+394, U+3A9, U+3BC, U+3C0, U+1EA0-1EA1, U+1EB8-1EB9, U+1EBC-1EBD, U+1ECA-1ECD, U+1EE4-1EE5, U+2007-2008, U+200A, U+2010, U+2012, U+2015, U+2021, U+2030, U+2070, U+2074-2079, U+2080-2089, U+2105-2106, U+2116, U+2126, U+212E, U+21E7, U+2202, U+2205-2206, U+220F, U+2211, U+2219-221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+2317-2318, U+2325, U+25A0-25A1, U+25B2-25B3, U+25B6-25B7, U+25BC-25BD, U+25C0-25C1, U+25C6-25C7, U+25CA-25CB, U+25CF, U+2B1B-2B1C, U+2B98-2B9F, U+FB00-FB04"
    }
  ]
} satisfies Record<string, FontFace[]>;

export type FontName = keyof typeof fontFaces;
