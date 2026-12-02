#include <ACB_SmartCar_V2.h>

#define Left_sensor 35 //declare the pin of left tracking sensor
#define Right_sensor 39 //declare the pin of right tracking sensor
ACB_SmartCar_V2 ACB_SmartCar;

void setup(){
  ACB_SmartCar.Init();
  Serial.begin(115200);
  pinMode(Left_sensor, INPUT);
  pinMode(Right_sensor, INPUT);
}

void loop(){
  //Read the value of left tracking sensor
  Serial.print("Left_sensor_value:");
  Serial.println(analogRead(Left_sensor));
 //Read the value of right tracking sensor
  Serial.print("Right_sensor_value:");
  Serial.println(analogRead(Right_sensor));
  delay(1000);
}

