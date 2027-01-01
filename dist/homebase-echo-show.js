/* Homebase Echo Show: bildschirmfüllendes Dashboard (ausgelegt auf 15,6 Zoll, 16:9), skaliert sich selbst */
const VERSION = "0.3.1";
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
.now .wi{width:150px;height:150px}
.temp{font-size:84px;line-height:1;font-weight:500;white-space:nowrap}
.cond{font-size:28px;margin-top:8px}.extra{font-size:24px;color:var(--t2);margin-top:4px}
.wi{display:block;flex:none}
.hours{position:relative;border-top:2px solid var(--line);padding-top:14px}
.hours .row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
.hours .row>div{display:flex;flex-direction:column;align-items:center;font-size:22px;color:var(--t2)}
.hours .wi{width:56px;height:56px;margin:2px 0}
.hours .curve{display:block;width:100%;height:84px;overflow:visible}
.hours .curve text{font-size:25px;font-weight:600;fill:var(--t1);text-anchor:middle}
.rain{font-size:21px;line-height:26px;height:26px;color:#6fb9f5;font-weight:500}
.days{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:12px}
.days>div{display:flex;flex-direction:column;align-items:center;background:#222b35;border-radius:18px;padding:10px 12px 8px;font-size:23px;color:var(--t2)}
.days>div.today{background:#2a3644;color:var(--t1)}
.days .wi{width:62px;height:62px}
.days .tt{display:flex;justify-content:space-between;width:100%;font-size:24px;line-height:1.2}
.days b{color:var(--t1);font-weight:600}
.days .range{display:block;width:100%;height:8px;margin:5px 0 4px}
.heat{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:20px}
.heat button{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:18px;padding:20px 24px;position:relative;overflow:hidden}
.heat ha-icon{--mdc-icon-size:58px;color:var(--c)}
.heat .n{font-size:24px;color:var(--t2)}.heat .v{font-size:46px;font-weight:600;line-height:1.15;white-space:nowrap}
.bar{grid-column:1/-1;height:12px;border-radius:6px;background:var(--line);margin-top:12px;overflow:hidden}
.bar i{display:block;height:100%;border-radius:6px;background:var(--c)}
.heat.four button{padding:18px 18px;column-gap:14px}.heat.four ha-icon{--mdc-icon-size:48px}.heat.four .n{font-size:22px}.heat.four .v{font-size:38px}
.heat .toggle{grid-template:"i n n" auto "i v k" auto / auto 1fr auto;align-content:center}
.toggle>div{display:contents}.toggle ha-icon{grid-area:i}.toggle .n{grid-area:n;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.toggle .v{grid-area:v}.toggle .knob{grid-area:k}
.heat .toggle ha-icon{color:var(--t2)}.heat .toggle.on ha-icon{color:var(--good)}
.knob{width:76px;height:44px;border-radius:22px;background:#3a4653;position:relative;transition:background .2s}
.knob::after{content:"";position:absolute;left:5px;top:5px;width:34px;height:34px;border-radius:50%;background:#dfe6ed;transition:transform .2s}
.toggle.on .knob{background:var(--good)}.toggle.on .knob::after{transform:translateX(32px);background:#fff}
.toggle:disabled{opacity:.5;cursor:default}.toggle.wait .knob{opacity:.55}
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

// Eigene, flächige Wettersymbole (64 x 64) aus Bausteinen; die Farbverläufe stehen einmal in ICON_DEFS.
const ICON_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="hes-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf6b"/><stop offset="1" stop-color="#f79a1e"/></linearGradient>
<linearGradient id="hes-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f0dc"/><stop offset="1" stop-color="#b9bfe0"/></linearGradient>
<linearGradient id="hes-cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b3c3d4"/></linearGradient>
<linearGradient id="hes-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b8c8"/><stop offset="1" stop-color="#677a8e"/></linearGradient>
<linearGradient id="hes-range" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5aaef0"/><stop offset=".5" stop-color="#63cfa0"/><stop offset="1" stop-color="#f4b63a"/></linearGradient>
<linearGradient id="hes-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4b63a" stop-opacity=".32"/><stop offset="1" stop-color="#f4b63a" stop-opacity="0"/></linearGradient></defs></svg>`;
const PART = {
  sun: (x, y, r) => `<g stroke="#f9ad2c" stroke-width="${r * 0.24}" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, c = Math.cos(a), d = Math.sin(a), n = (v) => v.toFixed(1); return `<path d="M${n(x + c * r * 1.4)} ${n(y + d * r * 1.4)}L${n(x + c * r * 1.78)} ${n(y + d * r * 1.78)}"/>`; }).join("")}</g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#hes-sun)"/>`,
  moon: (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M6-17A18 18 0 1 0 17 8 15 15 0 0 1 6-17z" fill="url(#hes-moon)"/>`,
  cloud: (x, y, k, fill = "cloud") => `<path transform="translate(${x} ${y}) scale(${k})" d="M11 34a10.5 10.5 0 0 1-.9-20.9A15 15 0 0 1 38.6 9.8 12.2 12.2 0 1 1 41 34z" fill="url(#hes-${fill})"/>`,
  drops: (xs, len = 8) => `<g stroke="#4fa8ee" stroke-width="3.4" stroke-linecap="round">${xs.map((x, i) => `<path d="M${x} ${46 + (i % 2) * 3}l${-len * 0.35} ${len}"/>`).join("")}</g>`,
  flakes: (xs) => `<g stroke="#e6f3ff" stroke-width="2.1" stroke-linecap="round">${xs.map((x, i) => { const y = 51 + (i % 2) * 5; return `<path d="M${x - 4} ${y}h8M${x - 2} ${y - 3.5}l4 7M${x + 2} ${y - 3.5}l-4 7"/>`; }).join("")}</g>`,
  hail: (xs) => xs.map((x, i) => `<circle cx="${x}" cy="${50 + (i % 2) * 6}" r="3" fill="#cfe6fa"/>`).join(""),
  bolt: () => '<path d="M34 38l-9 13h7l-3 10 11-14h-7l4-9z" fill="#ffc93c"/>',
  lines: (ys, c) => `<g stroke="${c}" stroke-width="3.6" stroke-linecap="round">${ys.map(([x, y, w]) => `<path d="M${x} ${y}h${w}"/>`).join("")}</g>`,
  wind: () => '<g fill="none" stroke="#c3d2e0" stroke-width="4" stroke-linecap="round"><path d="M8 26h30a7 7 0 1 0-7-7"/><path d="M8 36h42a7 7 0 1 1-7 7"/><path d="M14 46h16"/></g>',
};
const ICON = {
  sunny: () => PART.sun(32, 32, 14), "clear-night": () => PART.moon(32, 33, 1.25),
  partlycloudy: (n) => (n ? PART.moon(42, 22, 0.8) : PART.sun(41, 23, 10.5)) + PART.cloud(5, 21, 0.95),
  cloudy: () => PART.cloud(22, 9, 0.72, "dark") + PART.cloud(4, 18, 1),
  fog: () => PART.cloud(6, 4, 0.98) + PART.lines([[10, 46, 44], [17, 55, 30]], "#b9c8d6"),
  rainy: () => PART.drops([22, 33, 44]) + PART.cloud(6, 6, 1), pouring: () => PART.drops([17, 27, 37, 47], 12) + PART.cloud(6, 6, 1, "dark"),
  snowy: () => PART.flakes([19, 32, 45]) + PART.cloud(6, 6, 1), "snowy-rainy": () => PART.drops([21, 43]) + PART.flakes([32]) + PART.cloud(6, 6, 1),
  hail: () => PART.hail([19, 28, 37, 46]) + PART.cloud(6, 6, 1, "dark"),
  lightning: () => PART.cloud(6, 6, 1, "dark") + PART.bolt(), "lightning-rainy": () => PART.drops([19, 47]) + PART.cloud(6, 6, 1, "dark") + PART.bolt(),
  windy: () => PART.wind(), "windy-variant": () => PART.cloud(20, 2, 0.7) + PART.wind(),
  exceptional: () => '<path d="M32 9 58 54H6z" fill="#ee8434" stroke="#ee8434" stroke-width="4" stroke-linejoin="round"/><path d="M32 25v14M32 46v.5" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
};
export const weatherIcon = (condition, night = false) => `<svg class="wi" viewBox="0 0 64 64" aria-hidden="true">${(ICON[condition === "sunny" && night ? "clear-night" : condition] ?? ICON.cloudy)(night)}</svg>`;

/** Liegt der Zeitpunkt (ms) nachts? Auf- und Untergang dürfen von einem anderen Tag sein. */
export function isNight(t, rising, setting) {
  const R = Date.parse(rising), S = Date.parse(setting), D = 864e5, mod = (v) => ((v % D) + D) % D;
  return Number.isNaN(R) || Number.isNaN(S) ? false : mod(t - R) >= mod(S - R);
}
/** Weiche Kurve durch die Punkte [[x, y], …] */
export function smoothPath(p) {
  return p.map(([x, y], i) => {
    if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
    const [a, b] = p[i - 1], m = (a + x) / 2;
    return `C${m.toFixed(1)} ${b.toFixed(1)} ${m.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join("");
}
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

/**
 * Entscheidet, ob eine Kamera live gezeigt wird: feste Dauer (hold, ms) ab jeder neu erkannten Bewegung.
 * Wie lange der Melder danach auf „an“ bleibt, spielt keine Rolle. mem merkt sich den Verlauf.
 */
export function liveState(mem, st, now, hold) {
  if (usable(st)) {
    const isEvent = st.entity_id?.startsWith("event.");
    const key = isEvent ? st.state : st.state === "on" ? `on${st.attributes?.lastMotion ?? st.attributes?.lastMotionTime ?? ""}` : "off";
    const fresh = mem.seen !== undefined && mem.seen !== key && (isEvent ? now - Date.parse(st.state) < 300e3 : key !== "off");
    if (fresh) {
      if (!(mem.until > now)) mem.start = now;
      mem.until = Math.min(now + hold, mem.start + Math.max(hold, MAX_LIVE));
    }
    mem.seen = key;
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
    live: "Livebild", motion: "Bewegung", hold: "Dauer des Livebilds ab Bewegung", lite: "Sparsame Animation",
  };
  const helpers = {
    weather: "Wetter-Entität, z. B. von Weather Fusion.",
    max: "Nur nötig, wenn der Sensor kg liefert statt %.",
    low: "Standard: 20 %.",
    hold: "Standard: 60 Sekunden. Erneute Bewegung verlängert, höchstens auf 3 Minuten.",
    lite: "Empfohlen für den Echo Show. Die Energielinien laufen ruckiger, brauchen aber weniger Leistung.",
    motion: "Bewegungssensor (binary_sensor) oder Ereignis (event).",
  };
  return {
    schema: [
      ent("weather", "weather"),
      sec("pellets", "Pelletslager", "mdi:silo", [ent("entity", "sensor"), num("max", 100000, "kg"), num("low", 100, "%")]),
      sec("solar_thermal", "Solarthermie", "mdi:solar-power-variant", [ent("entity", "sensor")]),
      sec("hot_water", "Warmwasser", "mdi:water-thermometer", [ent("entity", "sensor")]),
      sec("blinds", "Rolloautomatik", "mdi:window-shutter-auto", [ent("entity", ["input_boolean", "switch", "automation"]), { name: "name", selector: { text: {} } }]),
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
    this._onVisible ??= () => { if (this._awake) this._requestLock(); };
    document.addEventListener("visibilitychange", this._onVisible);
    this._start();
  }
  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this._onVisible);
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
    const blinds = c.blinds?.entity ? `<button class="box toggle" role="switch" aria-checked="false"><ha-icon icon="mdi:window-shutter-auto"></ha-icon><div><div class="n">${escapeHtml(c.blinds.name || "Rolloautomatik")}</div><div class="v">–</div></div><span class="knob"></span></button>` : "";
    const tiles = heat + blinds, four = (tiles.match(/<button/g) ?? []).length > 3;
    const cams = CAMS.filter((k) => c[k]?.snapshot || c[k]?.live);
    this.shadowRoot.innerHTML = `<style>${ECHO_CSS}</style>${ICON_DEFS}<div class="wall"><div class="stage">
      <div class="power"><div class="hint">Energiefluss wird geladen …</div></div>
      <div class="right">
        <div class="box weather"><div class="top"><div><div class="time"></div><div class="date"></div></div><button class="now"></button></div>
          <div class="hours"></div><div class="days"></div>
          <div class="menu"><button data-act="full" aria-label="Vollbild und Wachhalten" aria-pressed="false"><ha-icon icon="mdi:fullscreen"></ha-icon></button><button data-act="menu" aria-label="Home-Assistant-Menü ein- oder ausblenden"><ha-icon icon="mdi:menu"></ha-icon></button></div></div>
        ${tiles ? `<div class="heat${four ? " four" : ""}">${tiles}</div>` : '<div class="box hint">Heizungssensoren im Karten-Editor auswählen.</div>'}
        ${cams.length ? `<div class="cams">${cams.map((k, i) => `<button class="cam" data-cam="${k}"><div class="none">Kein Bild</div><img alt="" hidden><div class="live"></div><div class="bar2"><span class="cn">${escapeHtml(c[k].name || `Kamera ${i + 1}`)}</span><span class="tag"></span></div></button>`).join("")}</div>` : '<div class="box hint">Kameras im Karten-Editor auswählen.</div>'}
      </div></div></div>`;
    for (const k of cams) this._cams[k] = { cfg: c[k], el: this._$(`[data-cam="${k}"]`), mem: {} };
    this._$(".toggle")?.addEventListener("click", () => this._toggleBlinds());
    this._$(".now").addEventListener("click", () => this._info(c.weather));
    this.shadowRoot.querySelectorAll("[data-heat]").forEach((b) => b.addEventListener("click", () => this._info(c[b.dataset.heat].entity)));
    for (const cam of Object.values(this._cams)) cam.el.addEventListener("click", () => this._info(cam.cfg.live || cam.cfg.snapshot));
    this._$('[data-act="full"]').addEventListener("click", () => this._toggleAwake());
    this._$('[data-act="menu"]').addEventListener("click", () => { this._full = !this._full; this._mode(); });
  }
  // ---- Rolloautomatik
  async _toggleBlinds() {
    const id = this._cfg.blinds.entity, st = this._hass?.states[id];
    if (!usable(st) || this._switching) return;
    this._switching = true;
    this._renderBlinds();
    try { await this._hass.callService("homeassistant", st.state === "on" ? "turn_off" : "turn_on", { entity_id: id }); } catch { /* Home Assistant zeigt den Fehler selbst an */ }
    this._switching = false;
    this._renderBlinds();
  }
  _renderBlinds() {
    const b = this._$(".toggle");
    if (!b) return;
    const st = this._hass.states[this._cfg.blinds.entity], ok = usable(st), on = ok && st.state === "on";
    b.disabled = !ok;
    b.classList.toggle("on", on);
    b.classList.toggle("wait", !!this._switching);
    b.setAttribute("aria-checked", String(on));
    b.querySelector(".v").textContent = ok ? (on ? "Ein" : "Aus") : "–";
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
    this._requestLock();
  }
  // Der Browser gibt die Sperre frei, sobald die Seite verdeckt ist; beim Zurückkehren neu anfordern.
  async _requestLock() {
    if (this._lock || this._locking || !navigator.wakeLock || document.visibilityState !== "visible") return;
    this._locking = true;
    try {
      const l = await navigator.wakeLock.request("screen");
      if (!this._awake) await l.release();
      else if (!l.released) {
        this._lock = l;
        l.addEventListener("release", () => { if (this._lock === l) this._lock = null; });
      }
    } catch { /* nicht erlaubt, dann hält nur der Ton wach */ }
    this._locking = false;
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
    const w = this._$(".hours").clientWidth;
    if (w && Math.abs(w - (this._fcWidth ?? w)) > 2) this._renderForecast();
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
  _night(t) {
    const a = this._hass?.states["sun.sun"]?.attributes;
    return !!a && isNight(t, a.next_rising, a.next_setting);
  }
  _renderForecast() {
    const deg = (v) => (v == null ? "–" : `${Math.round(v)}°`);
    const rain = (e) => (e.precipitation_probability >= 5 ? `${Math.round(e.precipitation_probability)} %` : e.precipitation_probability == null && e.precipitation > 0 ? `${e.precipitation.toLocaleString(this._lang(), { maximumFractionDigits: 1 })} mm` : "");
    const set = (sel, html) => { const el = this._$(sel); if (el) { el.innerHTML = html; el.style.display = html ? "" : "none"; } };
    const now = Date.now();
    const hours = (this._forecast.hourly ?? []).filter((e) => Date.parse(e.datetime) > now && e.temperature != null).slice(0, 8);
    const days = (this._forecast.daily ?? []).slice(0, 6);

    let html = "";
    if (hours.length > 1) {
      const ts = hours.map((e) => e.temperature), lo = Math.min(...ts), span = Math.max(4, Math.max(...ts) - lo), W = this._fcWidth = Math.max(0, this._$(".hours").clientWidth || this._$(".weather").clientWidth - 60) || 1000, step = W / hours.length;
      const p = ts.map((t, i) => [step * (i + 0.5), 74 - ((t - lo) / span) * 36]), line = smoothPath(p);
      const cell = (f) => `<div class="row">${hours.map((e) => `<div>${f(e)}</div>`).join("")}</div>`;
      html = cell((e) => `${new Date(e.datetime).toLocaleTimeString(this._lang(), { hour: "2-digit", minute: "2-digit" })}${weatherIcon(e.condition, this._night(Date.parse(e.datetime)))}`)
        + `<svg class="curve" viewBox="0 0 ${W} 84"><path d="${line}L${p.at(-1)[0]} 84L${p[0][0]} 84z" fill="url(#hes-fill)"/><path d="${line}" fill="none" stroke="#f4b63a" stroke-width="4" stroke-linecap="round"/>${p.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#1a2129" stroke="#f4b63a" stroke-width="3.5"/><text x="${x}" y="${y - 15}">${deg(ts[i])}</text>`).join("")}</svg>`
        + cell((e) => `<div class="rain">${rain(e)}</div>`);
    }
    set(".hours", html);

    const all = days.flatMap((e) => [e.temperature, e.templow]).filter((v) => v != null), min = Math.min(...all), range = Math.max(1, Math.max(...all) - min);
    set(".days", days.map((e) => {
      const d = new Date(e.datetime), today = d.toDateString() === new Date().toDateString();
      const a = e.templow == null ? null : ((e.templow - min) / range) * 100, b = ((e.temperature - min) / range) * 100;
      const bar = a === null ? "" : `<svg class="range" viewBox="0 0 100 8" preserveAspectRatio="none"><rect width="100" height="8" rx="4" fill="#36424f"/><svg x="${a}" width="${Math.max(7, b - a)}" height="8" viewBox="${a} 0 ${Math.max(7, b - a)} 8" preserveAspectRatio="none"><rect width="100" height="8" fill="url(#hes-range)"/></svg></svg>`;
      return `<div class="${today ? "today" : ""}">${today ? "Heute" : d.toLocaleDateString(this._lang(), { weekday: "short" })}${weatherIcon(e.condition)}<div class="tt"><span>${e.templow == null ? "" : deg(e.templow)}</span><b>${deg(e.temperature)}</b></div>${bar}<div class="rain">${rain(e)}</div></div>`;
    }).join(""));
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
        nowEl.innerHTML = `${weatherIcon(w.state, this._night(Date.now()))}<div><div class="temp">${a.temperature == null ? "–" : `${num(a.temperature, 1)}°`}</div><div class="cond">${escapeHtml(h.formatEntityState?.(w) ?? w.state)}</div><div class="extra">${escapeHtml(extra)}</div></div>`;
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
    this._renderBlinds();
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
    const h = this._hass, now = Date.now(), hold = (this._cfg.hold ?? 60) * 1000;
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
