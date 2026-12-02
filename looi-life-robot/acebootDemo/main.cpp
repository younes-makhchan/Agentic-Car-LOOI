#include <Arduino.h>
#include <ACB_SmartCar_V2.h>

ACB_SmartCar_V2 ACB_SmartCar;

void setup()
{
    Serial.begin(115200);
    delay(1000);
    Serial.println("==========================================");
    Serial.println("ACEBOTT ESP32 Max V3 - Smart Car Ready");
    Serial.println("==========================================");

    ACB_SmartCar.Init();
    Serial.println("Starting forward movement in 2 seconds...");
    delay(2000);
}

void loop()
{
    Serial.println("[CAR] Moving Forward (Speed: 150)...");
    ACB_SmartCar.Move(Forward, 150);
    delay(2000);

    Serial.println("[CAR] Stopping...");
    ACB_SmartCar.Move(Stop, 0);
    delay(3000);
}
