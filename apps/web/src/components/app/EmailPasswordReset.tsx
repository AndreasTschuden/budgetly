import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Tailwind,
} from '@react-email/components';

const PasswordReset = ({url , name} : { url: string , name: string}) => {

  return (
    <Html lang="de" dir="ltr">
      <Tailwind>
        <Head />
        <Preview>Passwort zurücksetzen</Preview>
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white mx-auto px-[32px] py-[40px] rounded-[8px] max-w-[600px]">
            <Section>
              <Heading className="text-black text-[24px] font-bold mb-[32px] text-center">
                Passwort zurücksetzen
              </Heading>
              
              <Text className="text-gray-800 text-[16px] leading-[24px] mb-[24px]">
                Hallo {name},
              </Text>
              
              <Text className="text-gray-800 text-[16px] leading-[24px] mb-[24px]">
                Sie haben eine Anfrage zum Zurücksetzen Ihres Passworts gestellt. Klicken Sie auf den Button unten, um ein neues Passwort zu erstellen.
              </Text>
              
              <Section className="text-center mb-[32px]">
                <Button
                  href={url}
                  className="bg-black text-white px-[32px] py-[16px] rounded-[8px] text-[16px] font-semibold no-underline box-border"
                >
                  Neues Passwort erstellen
                </Button>
              </Section>
              
              <Text className="text-gray-600 text-[14px] leading-[20px] mb-[16px]">
                Falls der Button nicht funktioniert, können Sie auch diesen Link in Ihren Browser kopieren:
              </Text>
              
              <Text className="text-gray-500 text-[14px] leading-[20px] mb-[32px] break-all">
                {url}
              </Text>
              
              <Text className="text-gray-600 text-[14px] leading-[20px] mb-[16px]">
                Dieser Link ist 1 Stunde gültig. Aus Sicherheitsgründen können Sie diesen Link nur einmal verwenden.
              </Text>
              
              <Text className="text-gray-600 text-[14px] leading-[20px] mb-[32px]">
                Falls Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese Email. Ihr Passwort bleibt dann unverändert.
              </Text>
            </Section>
            
            <Section className="border-t border-gray-200 pt-[24px]">
              <Text className="text-gray-500 text-[12px] leading-[16px] text-center m-0">
                © 2026 Ihr Unternehmen. Alle Rechte vorbehalten.
              </Text>
              <Text className="text-gray-500 text-[12px] leading-[16px] text-center m-0 mt-[8px]">
                Musterstraße 123, 1010 Wien, Österreich
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

PasswordReset.PreviewProps = {
  userEmail: "atschuden77@gmail.com",
  resetUrl: "https://example.com/reset-password?token=def456uvw123",
};

export default PasswordReset;