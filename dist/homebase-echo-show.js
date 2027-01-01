/* Homebase Echo Show: bildschirmfüllendes Dashboard (ausgelegt auf 15,6 Zoll, 16:9), skaliert sich selbst */
const VERSION = "0.1.0";
const SILENCE = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA/+MYxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxDsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxLEAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"; // stille MP3 als Data-URL, wird beim Bauen eingesetzt

const ECHO_W = 1920, ECHO_H = 1080; // Entwurfsgröße; die Höhe wächst mit, wenn mehr Platz ist
const POWER_TYPE = "custom:homebase-power-flow";
const CAMS = ["cam1", "cam2", "cam3"];
const MAX_LIVE = 180e3; // Sicherheitsgrenze, schont Akku-Kameras

const ECHO_CSS = `
:host{display:block;height:calc(100vh - var(--header-height,56px));
 --bg:#0e1318;--card:#1a2129;--line:#2b343f;--t1:#f2f5f8;--t2:#aeb8c4;--blue:#4a9fe0;--sun:#f2b632;--warm:#ee8434;--good:#35b37a;--bad:#e0453c}
:host([preview]){height:auto;aspect-ratio:1920/1030}
.wall{position:relative;width:100%;height:100%;overflow:hidden;background:var(--bg);color:var(--t1);font-family:Roboto,system-ui,sans-serif}
.wall.full{position:fixed;inset:0;height:auto;width:auto;z-index:6}
.stage{position:absolute;left:0;top:0;transform-origin:0 0;box-sizing:border-box;padding:20px;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:20px}
.power{position:relative;overflow:hidden;border-radius:22px;background:var(--card);
 --ha-card-background:transparent;--card-background-color:transparent;--ha-card-border-width:0;--ha-card-box-shadow:none;--primary-text-color:var(--t1);--secondary-text-color:var(--t2)}
.power .fit{position:absolute;left:0;top:0;transform-origin:0 0;width:440px}
.hint{padding:28px;font-size:24px;line-height:1.4;color:var(--t2)}
.right{display:grid;grid-template-rows:minmax(0,1fr) auto auto;gap:20px;min-width:0}
.box{background:var(--card);border-radius:22px;min-width:0}
button{font:inherit;color:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer}
button:focus-visible{outline:4px solid var(--blue);outline-offset:-4px}
.weather{display:grid;grid-template-rows:1fr auto auto;padding:22px 30px 20px;gap:14px;position:relative}
.top{display:flex;justify-content:space-between;align-items:center;gap:30px}
.time{font-size:118px;line-height:1;font-weight:500;font-variant-numeric:tabular-nums}
.date{font-size:30px;color:var(--t2);margin-top:8px}
.now{display:flex;align-items:center;gap:22px;margin-right:64px}
.now ha-icon{--mdc-icon-size:118px}
.temp{font-size:84px;line-height:1;font-weight:500;white-space:nowrap}
.cond{font-size:28px;margin-top:8px}.extra{font-size:24px;color:var(--t2);margin-top:4px}
.fc{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);border-top:2px solid var(--line);padding-top:12px}
.fc>div{text-align:center;font-size:24px;color:var(--t2)}
.fc ha-icon{--mdc-icon-size:44px;display:block;margin:5px 0}
.fc b{color:var(--t1);font-weight:600;font-size:28px}.fc .lo{margin-left:8px}
.fc .rain{color:var(--blue);font-size:22px;min-height:26px}
.heat{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:20px}
.heat button{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:18px;padding:20px 24px;position:relative;overflow:hidden}
.heat ha-icon{--mdc-icon-size:58px;color:var(--c)}
.heat .n{font-size:24px;color:var(--t2)}.heat .v{font-size:46px;font-weight:600;line-height:1.15;white-space:nowrap}
.bar{grid-column:1/-1;height:12px;border-radius:6px;background:var(--line);margin-top:12px;overflow:hidden}
.bar i{display:block;height:100%;border-radius:6px;background:var(--c)}
.cams{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:20px}
.cam{position:relative;height:204px;overflow:hidden;border-radius:22px;background:#05070a;width:100%;display:block}
.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cam .live{position:absolute;inset:0;pointer-events:none;--ha-card-border-radius:0;--ha-card-border-width:0}
.cam .live>*{display:block;position:absolute;left:0;right:0;top:50%;transform:translateY(-50%)}
.cam .bar2{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:26px 16px 10px;font-size:24px;
 background:linear-gradient(transparent,rgba(0,0,0,.78));color:#fff}
.cam .tag{font-size:21px;white-space:nowrap}
.cam.on{box-shadow:0 0 0 5px var(--bad)}
.cam.on .tag{background:var(--bad);border-radius:8px;padding:2px 10px;font-weight:600}
.cam .none{position:absolute;inset:0;display:grid;place-items:center;font-size:24px;color:#aeb8c4}
.menu{position:absolute;right:12px;top:10px;display:flex;flex-direction:column}
.menu button{position:relative;width:60px;height:60px;display:grid;place-items:center;color:var(--t2);opacity:.45;border-radius:14px}
.menu button.active{opacity:.8}
.menu button.active::after{content:"";position:absolute;right:11px;top:11px;width:10px;height:10px;border-radius:50%;background:var(--good)}
.menu ha-icon{--mdc-icon-size:30px}
`;

const WEATHER_ICON = {
  "clear-night": ["mdi:weather-night", "#c5cfe6"], cloudy: ["mdi:weather-cloudy", "#b4bfcb"], fog: ["mdi:weather-fog", "#b4bfcb"],
  hail: ["mdi:weather-hail", "#8cc4ee"], lightning: ["mdi:weather-lightning", "#f2b632"], "lightning-rainy": ["mdi:weather-lightning-rainy", "#f2b632"],
  partlycloudy: ["mdi:weather-partly-cloudy", "#f2cf7a"], pouring: ["mdi:weather-pouring", "#4a9fe0"], rainy: ["mdi:weather-rainy", "#6fb4e8"],
  snowy: ["mdi:weather-snowy", "#e4eef7"], "snowy-rainy": ["mdi:weather-snowy-rainy", "#b9d9f0"], sunny: ["mdi:weather-sunny", "#f2b632"],
  windy: ["mdi:weather-windy", "#b4bfcb"], "windy-variant": ["mdi:weather-windy-variant", "#b4bfcb"], exceptional: ["mdi:alert-circle-outline", "#ee8434"],
};
const weatherIcon = (c) => { const [i, col] = WEATHER_ICON[c] ?? ["mdi:weather-cloudy-alert", "#b4bfcb"]; return `<ha-icon icon="${i}" style="color:${col}"></ha-icon>`; };
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Zahlenwert eines Sensors oder null */
export const numeric = (st) => (usable(st) && st.state !== "" && Number.isFinite(Number(st.state)) ? Number(st.state) : null);
const usable = (st) => !!st && !["unavailable", "unknown"].includes(st.state);

/** Sucht in einer Dashboard-Konfiguration die erste Power-Flow-Karte */
export function findPowerCard(node) {
  if (!node || typeof node !== "object") return null;
  if (node.type === POWER_TYPE) return node;
  for (const v of Object.values(node)) { const f = findPowerCard(v); if (f) return f; }
  return null;
}

/** Entscheidet, ob eine Kamera live gezeigt wird. mem merkt sich den Verlauf, now in ms, hold in ms. */
export function liveState(mem, st, now, hold) {
  if (usable(st)) {
    const isEvent = st.entity_id?.startsWith("event.");
    const moved = isEvent
      ? mem.seen !== undefined && mem.seen !== st.state && now - Date.parse(st.state) < 300e3
      : st.state === "on";
    if (moved && !(mem.until > now)) mem.start = now;
    if (moved && now - mem.start < MAX_LIVE) mem.until = now + hold;
    mem.seen = st.state;
  }
  return mem.until > now;
}

/** Füllgrad 0 bis 1 oder null */
export function fillLevel(value, unit, max) {
  if (value === null) return null;
  const f = unit === "%" ? value / 100 : max > 0 ? value / max : null;
  return f === null ? null : Math.min(1, Math.max(0, f));
}

export function echoForm() {
  const ent = (name, domain) => ({ name, selector: { entity: { filter: { domain } } } });
  const sec = (name, title, icon, schema) => ({ type: "expandable", name, title, icon, schema });
  const num = (name, max, unit) => ({ name, selector: { number: { min: 0, max, step: 1, mode: "box", unit_of_measurement: unit } } });
  const labels = {
    weather: "Wetter", entity: "Sensor", max: "Volles Lager (kg)", low: "Warnfarbe unter (%)", name: "Name", snapshot: "Standbild (letzte Aufnahme oder Snapshot)",
    live: "Livebild", motion: "Bewegung", hold: "Livebild nach Bewegung zeigen", lite: "Sparsame Animation",
  };
  const helpers = {
    weather: "Wetter-Entität, z. B. von Weather Fusion.",
    max: "Nur nötig, wenn der Sensor kg liefert statt %.",
    low: "Standard: 20 %.",
    hold: "Standard: 45 Sekunden nach der letzten Bewegung.",
    lite: "Empfohlen für den Echo Show. Die Energielinien laufen ruckiger, brauchen aber weniger Leistung.",
    motion: "Bewegungssensor (binary_sensor) oder Ereignis (event).",
  };
  return {
    schema: [
      ent("weather", "weather"),
      sec("pellets", "Pelletslager", "mdi:silo", [ent("entity", "sensor"), num("max", 100000, "kg"), num("low", 100, "%")]),
      sec("solar_thermal", "Solarthermie", "mdi:solar-power-variant", [ent("entity", "sensor")]),
      sec("hot_water", "Warmwasser", "mdi:water-thermometer", [ent("entity", "sensor")]),
      ...CAMS.map((k, i) => sec(k, `Kamera ${i + 1}`, "mdi:cctv", [
        { name: "name", selector: { text: {} } }, ent("snapshot", ["camera", "image"]), ent("live", "camera"), ent("motion", ["binary_sensor", "event"])])),
      num("hold", 180, "s"),
      { name: "lite", default: true, selector: { boolean: {} } },
    ],
    computeLabel: (s) => labels[s.name],
    computeHelper: (s) => helpers[s.name],
  };
}

const EchoBase = globalThis.HTMLElement ?? class {};
class HomebaseEchoShow extends EchoBase {
  static getConfigForm() { return echoForm(); }
  static getStubConfig() { return { lite: true }; }
  getCardSize() { return 12; }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Konfiguration fehlt");
    this._cfg = { ...config };
    this._full = true;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._unsubscribe();
    this._cams = {};
    this._power = null;
    this._forecast = {};
    this._build();
    this._ready = true;
    this._showAwake();
    this._start();
  }
  set preview(v) { this._preview = v; this.toggleAttribute("preview", !!v); this._mode(); }
  get preview() { return this._preview; }
  set hass(h) {
    const first = !this._hass;
    this._hass = h;
    if (first) this._start();
    if (this._ready) this._render();
  }
  connectedCallback() {
    this._ro ??= new ResizeObserver(() => this._scale());
    this._start();
  }
  disconnectedCallback() {
    clearInterval(this._timer);
    this._timer = null;
    this._ro?.disconnect();
    this._unsubscribe();
    this._sleep();
    for (const c of Object.values(this._cams ?? {})) this._stopLive(c);
  }
  _start() {
    if (!this._ready || !this._hass || !this.isConnected) return;
    this._ro ??= new ResizeObserver(() => this._scale());
    this._ro.disconnect();
    this._ro.observe(this._$(".wall"));
    this._ro.observe(this._$(".power"));
    clearInterval(this._timer);
    this._timer = setInterval(() => this._tick(), 1000);
    if (!this._power) this._loadPower();
    this._subscribe();
    this._mode();
    this._tick();
    this._render();
  }
  _$(sel) { return this.shadowRoot.querySelector(sel); }

  _build() {
    const c = this._cfg;
    const tile = (key, name, icon, color) => (c[key]?.entity ? `<button class="box" data-heat="${key}" style="--c:${color}"><ha-icon icon="${icon}"></ha-icon><div><div class="n">${name}</div><div class="v">–</div></div>${key === "pellets" ? '<div class="bar" hidden><i></i></div>' : ""}</button>` : "");
    const heat = tile("pellets", "Pelletslager", "mdi:silo", "var(--good)") + tile("solar_thermal", "Solarthermie", "mdi:solar-power-variant", "var(--sun)") + tile("hot_water", "Warmwasser", "mdi:water-thermometer", "var(--warm)");
    const cams = CAMS.filter((k) => c[k]?.snapshot || c[k]?.live);
    this.shadowRoot.innerHTML = `<style>${ECHO_CSS}</style><div class="wall"><div class="stage">
      <div class="power"><div class="hint">Energiefluss wird geladen …</div></div>
      <div class="right">
        <div class="box weather"><div class="top"><div><div class="time"></div><div class="date"></div></div><button class="now"></button></div>
          <div class="fc hours"></div><div class="fc days"></div>
          <div class="menu"><button data-act="full" aria-label="Vollbild und Wachhalten" aria-pressed="false"><ha-icon icon="mdi:fullscreen"></ha-icon></button><button data-act="menu" aria-label="Home-Assistant-Menü ein- oder ausblenden"><ha-icon icon="mdi:menu"></ha-icon></button></div></div>
        ${heat ? `<div class="heat">${heat}</div>` : '<div class="box hint">Heizungssensoren im Karten-Editor auswählen.</div>'}
        ${cams.length ? `<div class="cams">${cams.map((k, i) => `<button class="cam" data-cam="${k}"><div class="none">Kein Bild</div><img alt="" hidden><div class="live"></div><div class="bar2"><span class="cn">${escapeHtml(c[k].name || `Kamera ${i + 1}`)}</span><span class="tag"></span></div></button>`).join("")}</div>` : '<div class="box hint">Kameras im Karten-Editor auswählen.</div>'}
      </div></div></div>`;
    for (const k of cams) this._cams[k] = { cfg: c[k], el: this._$(`[data-cam="${k}"]`), mem: {} };
    this._$(".now").addEventListener("click", () => this._info(c.weather));
    this.shadowRoot.querySelectorAll("[data-heat]").forEach((b) => b.addEventListener("click", () => this._info(c[b.dataset.heat].entity)));
    for (const cam of Object.values(this._cams)) cam.el.addEventListener("click", () => this._info(cam.cfg.live || cam.cfg.snapshot));
    this._$('[data-act="full"]').addEventListener("click", () => this._toggleAwake());
    this._$('[data-act="menu"]').addEventListener("click", () => { this._full = !this._full; this._mode(); });
  }
  // ---- Vollbild und Wachhalten: Beides erlaubt der Browser nur nach einer Berührung.
  _toggleAwake() {
    const off = this._awake && (document.fullscreenElement || !document.fullscreenEnabled);
    if (off) {
      this._sleep();
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      return;
    }
    this._awake = true;
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
    this._audio ??= Object.assign(new Audio(SILENCE), { loop: true });
    this._keepAwake();
    this._showAwake();
  }
  _keepAwake() {
    this._pausedAt = null;
    this._audio.play().catch(() => {});
    if (!this._lock && navigator.wakeLock && document.visibilityState === "visible")
      navigator.wakeLock.request("screen").then((l) => { if (!this._awake) return l.release(); this._lock = l; l.addEventListener("release", () => { this._lock = null; }); }).catch(() => {});
  }
  _checkAwake(now) {
    if (!this._awake) return;
    // Unterbricht Alexa den Ton (Ansage, Musik), erst nach 3 Minuten wieder starten, um nicht dazwischenzufunken.
    if (this._audio.paused) { this._pausedAt ??= now; if (now - this._pausedAt > 180e3) this._keepAwake(); } else this._pausedAt = null;
  }
  _sleep() {
    this._awake = false;
    this._audio?.pause();
    this._lock?.release().catch(() => {});
    this._lock = null;
    this._showAwake();
  }
  _showAwake() {
    const b = this._$('[data-act="full"]');
    b?.classList.toggle("active", !!this._awake);
    b?.setAttribute("aria-pressed", String(!!this._awake));
  }
  _info(entityId) {
    if (entityId) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }
  _mode() {
    const editing = this._preview || new URLSearchParams(location.search).get("edit") === "1";
    this._$?.(".wall")?.classList.toggle("full", !!this._full && !editing);
    this._scale();
  }
  _scale() {
    const wall = this.shadowRoot && this._$(".wall"), stage = wall && this._$(".stage");
    if (!stage || !wall.clientWidth || !wall.clientHeight) return;
    const s = Math.min(wall.clientWidth / ECHO_W, wall.clientHeight / ECHO_H);
    stage.style.width = `${wall.clientWidth / s}px`;
    stage.style.height = `${wall.clientHeight / s}px`;
    stage.style.transform = `scale(${s})`;
    this._fitPower();
  }
  _fitPower() {
    const box = this._$(".power"), fit = this._$(".fit");
    if (!fit || !fit.offsetHeight) return;
    const z = Math.min(box.clientHeight / fit.offsetHeight, 800 / fit.offsetWidth);
    fit.style.transform = `translateY(${Math.max(0, (box.clientHeight - fit.offsetHeight * z) / 2)}px) scale(${z})`;
    const w = `${Math.round(fit.offsetWidth * z)}px`;
    if (box.style.width !== w) box.style.width = w;
  }

  // ---- Energiefluss: eigene Angabe unter „power“, sonst die vorhandene Karte aus den Dashboards übernehmen
  async _loadPower() {
    if (this._loadingPower) return;
    this._loadingPower = true;
    const cfg = this._cfg;
    let found = cfg.power ?? null;
    try {
      if (!found) {
        const paths = [null];
        try { for (const d of await this._hass.callWS({ type: "lovelace/dashboards/list" })) paths.push(d.url_path); } catch { /* nur Standard-Dashboard */ }
        for (const url_path of paths) {
          try { found = findPowerCard(await this._hass.callWS({ type: "lovelace/config", url_path, force: false })); } catch { /* ohne eigene Konfiguration */ }
          if (found) break;
        }
      }
    } finally { this._loadingPower = false; }
    if (cfg !== this._cfg) return this._loadPower();
    const box = this._$(".power");
    if (!found) { box.style.width = "620px"; box.innerHTML = '<div class="hint">Keine Power-Flow-Karte gefunden. Lege sie in einem anderen Dashboard an, sie wird hier automatisch übernommen.</div>'; return; }
    const there = await Promise.race([customElements.whenDefined("homebase-power-flow").then(() => true), new Promise((ok) => setTimeout(ok, 10e3, false))]);
    if (cfg !== this._cfg) return this._loadPower();
    if (!there) { box.style.width = "620px"; box.innerHTML = '<div class="hint">Die Karte „Homebase Power Flow“ ist nicht installiert. Bitte zuerst über HACS hinzufügen.</div>'; return; }
    const card = document.createElement("homebase-power-flow");
    try { card.setConfig({ ...found, lite: cfg.lite !== false }); } catch (e) { box.textContent = e.message; return; }
    const fit = document.createElement("div");
    fit.className = "fit";
    fit.append(card);
    box.replaceChildren(fit);
    this._power = card;
    this._fitRo?.disconnect();
    this._fitRo = new ResizeObserver(() => this._fitPower());
    this._fitRo.observe(fit);
    this._render();
  }

  // ---- Wetter
  _subscribe() {
    const id = this._cfg.weather, st = id && this._hass.states[id];
    if (this._subs || !st) return;
    this._subs = [];
    const f = st.attributes.supported_features ?? 0;
    for (const [bit, type] of [[1, "daily"], [2, "hourly"]])
      if (f & bit) this._subs.push(this._hass.connection.subscribeMessage((m) => { this._forecast[type] = m.forecast ?? []; this._renderForecast(); }, { type: "weather/subscribe_forecast", forecast_type: type, entity_id: id }).catch(() => null));
  }
  _unsubscribe() {
    for (const s of this._subs ?? []) s.then((u) => u?.()).catch(() => {});
    this._subs = null;
  }
  _lang() { return this._hass?.locale?.language ?? "de-AT"; }
  _value(st) {
    const n = numeric(st);
    if (n === null) return usable(st) ? this._hass.formatEntityState?.(st) ?? st.state : "–";
    return `${n.toLocaleString(this._lang(), { maximumFractionDigits: Math.abs(n) >= 100 ? 0 : 1 })} ${st.attributes.unit_of_measurement ?? ""}`.trim();
  }
  _renderForecast() {
    const deg = (v) => (v == null ? "–" : `${Math.round(v)}°`);
    const rain = (e) => (e.precipitation_probability > 0 ? `${Math.round(e.precipitation_probability)} %` : e.precipitation > 0 ? `${e.precipitation.toLocaleString(this._lang(), { maximumFractionDigits: 1 })} mm` : "");
    const now = Date.now();
    const hours = (this._forecast.hourly ?? []).filter((e) => Date.parse(e.datetime) > now).slice(0, 8);
    const days = (this._forecast.daily ?? []).slice(0, 6);
    const set = (sel, html) => { const el = this._$(sel); if (el) { el.innerHTML = html; el.hidden = !html; el.style.display = html ? "" : "none"; } };
    set(".hours", hours.map((e) => `<div>${new Date(e.datetime).toLocaleTimeString(this._lang(), { hour: "2-digit", minute: "2-digit" })}${weatherIcon(e.condition)}<b>${deg(e.temperature)}</b><div class="rain">${rain(e)}</div></div>`).join(""));
    set(".days", days.map((e) => { const d = new Date(e.datetime);
      return `<div>${d.toDateString() === new Date().toDateString() ? "Heute" : d.toLocaleDateString(this._lang(), { weekday: "short" })}${weatherIcon(e.condition)}<b>${deg(e.temperature)}</b><span class="lo">${deg(e.templow)}</span><div class="rain">${rain(e)}</div></div>`; }).join(""));
  }

  // ---- Aktualisieren
  _render() {
    const h = this._hass, c = this._cfg;
    if (!h || !this._ready) return;
    if (this._power) this._power.hass = { states: h.states, locale: h.locale, themes: { darkMode: true } };
    const w = c.weather && h.states[c.weather], nowEl = this._$(".now");
    if (w !== this._lastWeather || !nowEl.innerHTML) {
      this._lastWeather = w;
      if (!usable(w)) nowEl.innerHTML = `<div class="extra">${c.weather ? "Wetter nicht verfügbar" : "Wetter im Karten-Editor auswählen"}</div>`;
      else {
        const a = w.attributes, num = (v, d = 0) => v.toLocaleString(this._lang(), { maximumFractionDigits: d });
        const extra = [a.humidity != null && `${num(a.humidity)} % Feuchte`, a.wind_speed != null && `Wind ${num(a.wind_speed)} ${a.wind_speed_unit ?? ""}`].filter(Boolean).join(" · ");
        nowEl.innerHTML = `${weatherIcon(w.state)}<div><div class="temp">${a.temperature == null ? "–" : `${num(a.temperature, 1)}°`}</div><div class="cond">${escapeHtml(h.formatEntityState?.(w) ?? w.state)}</div><div class="extra">${escapeHtml(extra)}</div></div>`;
      }
      this._subscribe();
    }
    this.shadowRoot.querySelectorAll("[data-heat]").forEach((b) => {
      const cfg = c[b.dataset.heat], st = h.states[cfg.entity], v = b.querySelector(".v");
      v.textContent = this._value(st);
      const bar = b.querySelector(".bar");
      if (bar) {
        const f = fillLevel(numeric(st), st?.attributes?.unit_of_measurement, cfg.max);
        bar.hidden = f === null;
        if (f !== null) { bar.firstElementChild.style.width = `${f * 100}%`; b.style.setProperty("--c", f * 100 < (cfg.low ?? 20) ? "var(--bad)" : "var(--good)"); }
      }
    });
    this._updateCams();
  }
  _tick() {
    const d = new Date(), t = d.toLocaleTimeString(this._lang(), { hour: "2-digit", minute: "2-digit" });
    const el = this._$(".time");
    if (el.textContent !== t) {
      el.textContent = t;
      this._$(".date").textContent = d.toLocaleDateString(this._lang(), { weekday: "long", day: "numeric", month: "long" });
      this._renderForecast();
    }
    this._updateCams();
    this._checkAwake(Date.now());
  }

  // ---- Kameras: Standbild, bei Bewegung Livebild
  _updateCams() {
    const h = this._hass, now = Date.now(), hold = (this._cfg.hold ?? 45) * 1000;
    if (!h) return;
    for (const cam of Object.values(this._cams)) {
      const m = cam.cfg.motion && h.states[cam.cfg.motion];
      const live = liveState(cam.mem, m, now, hold) && usable(h.states[cam.cfg.live]);
      if (cam.liveEl) cam.liveEl.hass = h;
      if (live && !cam.live) this._startLive(cam);
      else if (!live && cam.live) { this._stopLive(cam); cam.next = 0; cam.again = now + 30e3; }
      const tag = cam.el.querySelector(".tag");
      const at = m && usable(m) ? new Date(m.entity_id.startsWith("event.") ? m.state : m.last_changed) : null;
      const text = cam.live ? "LIVE" : at && !isNaN(at) ? `${at.toDateString() === new Date().toDateString() ? "" : `${at.toLocaleDateString(this._lang(), { day: "numeric", month: "numeric" })} `}${at.toLocaleTimeString(this._lang(), { hour: "2-digit", minute: "2-digit" })}` : "";
      if (tag.textContent !== text) tag.textContent = text;
      if (!cam.live) this._snapshot(cam, now);
    }
  }
  _snapshot(cam, now) {
    const st = this._hass.states[cam.cfg.snapshot || cam.cfg.live], pic = st?.attributes?.entity_picture;
    if (!pic || !usable(st)) return;
    const key = st.last_updated + (st.attributes.video_url ?? "");
    const again = cam.again && now > cam.again; // die neue Aufnahme ist erst kurz nach der Bewegung fertig
    if (cam.key === key && now < (cam.next ?? 0) && !again) return;
    if (again) cam.again = null;
    cam.key = key;
    cam.next = now + 300e3;
    const pre = new Image(), img = cam.el.querySelector("img");
    pre.onload = () => { img.src = pre.src; img.hidden = false; };
    pre.onerror = () => { cam.next = Date.now() + 30e3; };
    pre.src = pic.startsWith("data:") ? pic : `${pic}${pic.includes("?") ? "&" : "?"}t=${now}`;
  }
  async _startLive(cam) {
    cam.live = true;
    cam.el.classList.add("on");
    const helpers = await window.loadCardHelpers?.();
    if (!cam.live || cam.liveEl || !helpers) return;
    cam.liveEl = helpers.createCardElement({ type: "picture-entity", entity: cam.cfg.live, camera_view: "live", show_name: false, show_state: false, fit_mode: "cover", tap_action: { action: "none" }, hold_action: { action: "none" } });
    cam.liveEl.hass = this._hass;
    cam.el.querySelector(".live").replaceChildren(cam.liveEl);
  }
  _stopLive(cam) {
    cam.live = false;
    cam.el.classList.remove("on");
    cam.el.querySelector(".live").replaceChildren();
    cam.liveEl = null;
  }
}

if (globalThis.customElements && !customElements.get("homebase-echo-show")) {
  customElements.define("homebase-echo-show", HomebaseEchoShow);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "homebase-echo-show", name: "Homebase Echo Show", description: "Bildschirmfüllendes Dashboard mit Energiefluss, Wetter, Heizung und Kameras" });
  console.info(`homebase-echo-show ${VERSION}`);
}
