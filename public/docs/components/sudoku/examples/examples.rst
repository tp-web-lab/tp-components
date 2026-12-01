.. tp-restructuredtext-viewer::
   :label: tp-sudoku
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-sudoku::

            1. 36!518927!4!
            2. 18472!36!59
            3. 729!65!43!18
            4. 93281!7546!
            5. 5!4!1936827!
            6. 876245!9!31
            7. 2!1!7368!495!
            8. 4!98!57!2163
            9. 6534!9!1782

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/sudoku/sudoku.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-sudoku");
            element1.append(document.createTextNode("\n        "));

            const element2 = document.createElement("ol");
            element2.append(document.createTextNode("\n          "));

            const element3 = document.createElement("li");
            element3.append(document.createTextNode("36!518927!4!"));
            element2.append(element3);
            element2.append(document.createTextNode("\n          "));

            const element4 = document.createElement("li");
            element4.append(document.createTextNode("18472!36!59"));
            element2.append(element4);
            element2.append(document.createTextNode("\n          "));

            const element5 = document.createElement("li");
            element5.append(document.createTextNode("729!65!43!18"));
            element2.append(element5);
            element2.append(document.createTextNode("\n          "));

            const element6 = document.createElement("li");
            element6.append(document.createTextNode("93281!7546!"));
            element2.append(element6);
            element2.append(document.createTextNode("\n          "));

            const element7 = document.createElement("li");
            element7.append(document.createTextNode("5!4!1936827!"));
            element2.append(element7);
            element2.append(document.createTextNode("\n          "));

            const element8 = document.createElement("li");
            element8.append(document.createTextNode("876245!9!31"));
            element2.append(element8);
            element2.append(document.createTextNode("\n          "));

            const element9 = document.createElement("li");
            element9.append(document.createTextNode("2!1!7368!495!"));
            element2.append(element9);
            element2.append(document.createTextNode("\n          "));

            const element10 = document.createElement("li");
            element10.append(document.createTextNode("4!98!57!2163"));
            element2.append(element10);
            element2.append(document.createTextNode("\n          "));

            const element11 = document.createElement("li");
            element11.append(document.createTextNode("6534!9!1782"));
            element2.append(element11);
            element2.append(document.createTextNode("\n        "));
            element1.append(element2);
            element1.append(document.createTextNode("\n      "));
            example.append(element1);

            document.body.append(example);

      .. example:: Intermediate

         .. tp-sudoku::

            1. 758!23!649!1
            2. 2!319475!86
            3. 946581!723!
            4. 67!4329!8!1!5
            5. 81!26!7!5349
            6. 39!5!4!18672
            7. 4!297!53168!
            8. 1!638942!57
            9. 58716!293!4

      .. example:: Advanced

         .. tp-sudoku::

            1. 863!5!14729
            2. 5!1!9!2!7863!4
            3. 27463!98!51
            4. 48!71!52396
            5. 395!48!6!17!2
            6. 1267934!85!
            7. 7!5!2861943
            8. 9413!275!68
            9. 6389!4!521!7

      .. example:: Expert

         .. tp-sudoku::

            1. 7!43821!6!59
            2. 8!29!56!7431
            3. 561!4!39782
            4. 17!6!28!5!3!94
            5. 398174265
            6. 254!6!9!31!78!
            7. 6857!42913!
            8. 9!1235!68!4!7
            9. 43791!8!5!26
