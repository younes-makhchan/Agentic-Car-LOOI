#include <ACB_SmartCar_V2.h>
#include <ultrasonic.h>

ultrasonic myUltrasonic;
ACB_SmartCar_V2 ACB_SmartCar;

int UT_distance = 0;

void setup() {
  ACB_SmartCar.Init();
  Serial.begin(115200);//The serial port monitor is initialized with baud rate of 115200
  myUltrasonic.Init(13,14);
}

void loop() {
  UT_distance = myUltrasonic.Ranging();
  //the distance of the ultrasonic detection
  Serial.print(UT_distance);
  // The serial port shows the distance of ultrasonic detection
  Serial.println("cm");
  delay(1000);
}