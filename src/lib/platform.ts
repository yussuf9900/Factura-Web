export type SupportedPlatform = 'android' | 'ios' | 'other';

export interface PlatformInfo {
  id: SupportedPlatform;
  label: string;
  installNote: string;
}

export function detectUserPlatform(userAgent: string): PlatformInfo {
  const ua = userAgent.toLowerCase();

  if (ua.includes('android')) {
    return {
      id: 'android',
      label: 'Android',
      installNote: 'Installation directe via fichier APK signé.',
    };
  }

  if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
    return {
      id: 'ios',
      label: 'iOS',
      installNote:
        'Fichier IPA non signé (nécessite AltStore, SideStore ou Sideloadly sans compte Apple Developer).',
    };
  }

  return {
    id: 'other',
    label: 'Ordinateur / Autre',
    installNote:
      'Factura est une application mobile. Téléchargez le fichier Android (.apk) ou iOS (.ipa) pour le transférer sur votre appareil.',
  };
}
