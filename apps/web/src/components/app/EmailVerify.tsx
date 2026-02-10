import * as React from 'react';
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
} from "@react-email/components";

const EmailVerification = ({url , name} : { url: string , name: string}) => {

  return (
    <Html lang="de" dir="ltr">
      <Tailwind>
        <Head />
        <Preview>Bestätigen Sie Ihre Email-Adresse</Preview>
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white mx-auto px-[32px] py-[40px] rounded-[8px] max-w-[600px]">
            <Section>
              <Heading className="text-black text-[24px] font-bold mb-[32px] text-center">
                Email-Adresse bestätigen
              </Heading>
              
              <Text className="text-gray-800 text-[16px] leading-[24px] mb-[24px]">
                Hallo {name},
              </Text>
              
              <Text className="text-gray-800 text-[16px] leading-[24px] mb-[24px]">
                vielen Dank für Ihre Registrierung! Um Ihr Konto zu aktivieren, bestätigen Sie bitte Ihre Email-Adresse durch einen Klick auf den Button unten.
              </Text>
              
              <Section className="text-center mb-[32px]">
                <Button
                  href={url}
                  className="bg-black text-white px-[32px] py-[16px] rounded-[8px] text-[16px] font-semibold no-underline box-border"
                >
                  Email bestätigen
                </Button>
              </Section>
              
              <Text className="text-gray-600 text-[14px] leading-[20px] mb-[16px]">
                Falls der Button nicht funktioniert, können Sie auch diesen Link in Ihren Browser kopieren:
              </Text>
              
              <Text className="text-gray-500 text-[14px] leading-[20px] mb-[32px] break-all">
                {url}
              </Text>
              
              <Text className="text-gray-600 text-[14px] leading-[20px] mb-[32px]">
                Dieser Link ist 24 Stunden gültig. Falls Sie sich nicht registriert haben, können Sie diese Email ignorieren.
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

export default EmailVerification;