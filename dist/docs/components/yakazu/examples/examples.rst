.. tp-restructuredtext-viewer::
   :label: tp-yakazu
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-yakazu::

            1. 25431#9#4!
            2. 1#1524673
            3. #13!2#12#2
            4. 2#563274!1
            5. 12674385!#
            6. 34!21!5#1!2#
            7. #1#412563
            8. 2!31#2!#312
            9. 1#21#2431

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/yakazu/yakazu.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-yakazu");
            element1.append(document.createTextNode("\n      "));

            const element2 = document.createElement("ol");
            element2.append(document.createTextNode("\n      "));

            const element3 = document.createElement("li");
            element3.append(document.createTextNode("25431#9#4!"));
            element2.append(element3);
            element2.append(document.createTextNode("\n      "));

            const element4 = document.createElement("li");
            element4.append(document.createTextNode("1#1524673"));
            element2.append(element4);
            element2.append(document.createTextNode("\n      "));

            const element5 = document.createElement("li");
            element5.append(document.createTextNode("#13!2#12#2"));
            element2.append(element5);
            element2.append(document.createTextNode("\n      "));

            const element6 = document.createElement("li");
            element6.append(document.createTextNode("2#563274!1"));
            element2.append(element6);
            element2.append(document.createTextNode("\n      "));

            const element7 = document.createElement("li");
            element7.append(document.createTextNode("12674385!#"));
            element2.append(element7);
            element2.append(document.createTextNode("\n      "));

            const element8 = document.createElement("li");
            element8.append(document.createTextNode("34!21!5#1!2#"));
            element2.append(element8);
            element2.append(document.createTextNode("\n      "));

            const element9 = document.createElement("li");
            element9.append(document.createTextNode("#1#412563"));
            element2.append(element9);
            element2.append(document.createTextNode("\n      "));

            const element10 = document.createElement("li");
            element10.append(document.createTextNode("2!31#2!#312"));
            element2.append(element10);
            element2.append(document.createTextNode("\n      "));

            const element11 = document.createElement("li");
            element11.append(document.createTextNode("1#21#2431"));
            element2.append(element11);
            element2.append(document.createTextNode("\n      "));
            element1.append(element2);
            element1.append(document.createTextNode("\n      "));
            example.append(element1);

            document.body.append(example);

      .. example:: Grid 1 (9×9)

         .. tp-yakazu::

            1. #4#6!##12!3
            2. #13!8!24!675
            3. 1275384!96!
            4. 23541!6!78!9
            5. 3#12#3!241
            6. #143275!6!8
            7. 42!6915837
            8. #321!#231!4
            9. 3!4!8!7619!5!2

      .. example:: Grid 2 (6×6)

         .. tp-yakazu::

            1. 12#1#3
            2. #53214!
            3. 21!5!3!46
            4. 132#21
            5. 364152
            6. #412!3!5

      .. example:: Grid 3 (9×9)

         .. tp-yakazu::

            1. 4!123#5#21!
            2. #35214#12
            3. 42!31#8!##3!
            4. 2!4!86!37519!
            5. 18!6953427
            6. 374!5126#4!
            7. #5!1!42!6!3!#6
            8. 267849135
            9. 1##7!#12#8!

      .. example:: Grid 4 (9×9)

         .. tp-yakazu::

            1. 2#9!#4!#7#7
            2. 312#6!#123
            3. 4!#4!#5!1234
            4. 14!8672!359
            5. 5!#5#23!54!1
            6. #27135486
            7. 3#321!4675!
            8. 1!#6!#8##1!2
            9. 23!1495!7!68!

      .. example:: Grid 5 (9×9)

         .. tp-yakazu::

            1. #9!#1#3!##4
            2. #3!152!4#12
            3. 9!426!18537
            4. #1!#8!#7!#21!
            5. 678!32!5!149
            6. #2#251463
            7. #514!36278!
            8. 1!8274!9356
            9. #6!##12##5!

      .. example:: Grid 6 (8×8)

         .. tp-yakazu::

            1. 13!4!5!2#6!#
            2. ####3#12
            3. 4!73152!86
            4. ##6215!34!
            5. ##1#4123
            6. 6253!84!7!1!
            7. #3217645
            8. #1426!357

      .. example:: Grid 7 (9×9)

         .. tp-yakazu::

            1. #6!#1!##312
            2. 34!152!6!#2!1
            3. 12#3!###3!#
            4. 671235!4!89!
            5. 532416#4#
            6. 2!1##21#5!#
            7. 7813425!96
            8. 452!163!#7!#
            9. 89325416!7!

      .. example:: Grid 8 (9×9)

         .. tp-yakazu::

            1. ##5##123#
            2. 5!1!7!429683!
            3. #238!16547
            4. ##12!#231!4!
            5. 216!73!48!95
            6. 1493257!68!
            7. 32!45!189!76!
            8. #3864715!2
            9. ##21#3!421!

      .. example:: Grid 9 (9×9)

         .. tp-yakazu::

            1. 25!31!4####
            2. ##1!2!3#12#
            3. 12!5364!78!#
            4. ##4625371
            5. #1257!6!43#
            6. 2478135!6#
            7. 32!6!751!84!#
            8. 139482!65!7
            9. ##8!###21!#

      .. example:: Grid 10 (7×7)

         .. tp-yakazu::

            1. ####6#1!
            2. 1532!4#2!
            3. 26!135!4!7
            4. 3!2!451#3!
            5. #124356
            6. #3#12#4
            7. 1!42673!5
