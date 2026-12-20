# Pipo Tennis analyzer

Apri un video sul tuo dispositivo, rivedi l’impatto e scegli un consiglio da provare in campo. Puoi anche esplorare le guide animate e guardare esempi dei campioni.

### [Apri la web app su telefono o PC](https://leocity.github.io/coach-video-lite/)

Per avere l’ultima versione senza scaricare pacchetti, apri il link con Chrome o Edge aggiornato. Puoi installarla dal menu del browser. La prima volta attendi **Disponibile offline**. Le versioni successive si preparano in automatico e si attivano alla riapertura dopo aver chiuso tutte le schede dell’app.

**[Android · Scarica l’APK](https://github.com/leocity/coach-video-lite/releases/latest/download/Pipo-Tennis-analyzer.apk)**  
Android 9 o successivo, con Android System WebView aggiornato. Se hai Coach Video Lite 1.0, installa una volta il nuovo APK sopra quello precedente. Dalla 1.1 l’app controlla GitHub all’avvio, scarica gli aggiornamenti e verifica firma e integrità. Android chiede la conferma prima di installare. Puoi anche premere **Aggiornamenti** in fondo alla pagina.

**[PC · Scarica lo ZIP](https://github.com/leocity/coach-video-lite/releases/latest/download/Pipo-Tennis-analyzer-PC.zip)**  
Estrai lo ZIP e apri **Pipo-Tennis-analyzer.html** con Chrome o Edge aggiornato. Il file funziona offline. Se trova un aggiornamento, mostra il link per scaricarlo.

### Dal video al consiglio

1. Filma un solo gesto con camera ferma e corpo intero. Lascia un secondo prima del colpo e spazio per il finale. Preferisci MP4 H.264.
2. Scegli **Analizza un video**. Indica inquadratura e braccio dominante. Se il video è già rallentato, imposta il fattore in **Taglio e rallentamento**.
3. Tocca **Ottieni i consigli**. In automatico, conferma il colpo proposto o scegline uno. Per volée, smash e spostamenti seleziona direttamente il gesto.
4. Verifica che lo scheletro segua il giocatore giusto. Se riconosci il contatto in un altro fotogramma, fermati lì e premi **Impatto qui**.
5. Tocca una fase per rivedere il fotogramma e leggere cosa osservare e cosa provare. **Guida 3D** si attiva quando ci sono almeno due fasi in ordine, incluso l’impatto per i colpi.

### Confronta due video

Il tuo gesto è **A**. Tocca **Campioni** per affiancargli uno dei 15 filmati o inserire un link YouTube. Con **Video B** puoi invece scegliere un secondo file sul dispositivo, anche offline.

1. In B trova un gesto simile e metti in pausa sul contatto. Premi **Abbina impatto**.
2. Muovi il cursore di A: B segue il riferimento. Se B è già al rallentatore, imposta il suo fattore.
3. Per adattare il ritmo, premi **Sblocca B / aggiungi fase**. Scegli un’altra fase, fermati sul momento corrispondente in B e abbinala. Puoi ripetere per altre fasi. YouTube può arrotondare o ritardare gli spostamenti; per controlli fini usa due file locali.

### Esercizi

Apri **Esercizi in campo e a casa** dalla home o dalla fase che stai rivedendo. Trovi 11 proposte in campo e 9 a casa, divise per fondamentale. Tocca i tre passaggi per vedere lo schema sul campo o la posizione 3D. A casa puoi premere **Mostra il gesto a vuoto** e **Specchia**. In **Due altezze** passa da **Fianco** a **Petto** per confrontare le due quote. Le ripetizioni sono indicative. Parti lentamente, lascia spazio libero e interrompi in caso di dolore.

### Come interpretare il risultato

La posa, i tempi di impatto e il tipo di colpo sono stime da una singola camera. Il riconoscimento del colpo è sperimentale e usa indizi sul movimento delle mani e sul lancio. Può confondere diritto e rovescio, specialmente di lato, con mani coperte o video specchiati. Il contatto sulle corde e la forza impressa alla palla non sono misurati. Verifica i suggerimenti con il maestro.

Le sette animazioni sono schemi originali con tempi dilatati. In confronto si allineano ai riferimenti disponibili. Le fasi «solo guida» sono interpolate. Gli stili individuali variano.

### Guide e campioni

Puoi aprire le guide anche senza caricare un video. Scegli il colpo, avvia la demo e prova la pausa automatica all’impatto. Usa **Ruota 3D** o seleziona una vista. Il pulsante con le due frecce specchia la guida. Per il 3D serve WebGL 2.

La ricerca filtra in locale 15 video di professionisti, con il canale e un dettaglio da osservare. Per trovare altri esempi, scrivi un nome o un colpo e premi **Cerca su YouTube**. Senza testo cerchi il gesto selezionato al rallentatore. La disponibilità dei filmati dipende dai canali che li pubblicano.

### Privacy

L’elaborazione avviene sul dispositivo. L’app non richiede account, non conserva uno storico e non invia la ripresa a un server. Chiudendo il video perdi l’analisi. GitHub ospita la web app e gli aggiornamenti. L’APK richiede Internet per gli aggiornamenti e i filmati online. Scegliendo **Campioni** carichi il player di YouTube, che riceve l’ID del filmato e i comandi di riproduzione. **Cerca su YouTube** invia la ricerca visualizzata. Questi servizi possono ricevere indirizzo IP e dati tecnici del browser.

### Riferimenti e licenze

[MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js) · USTA: [diritto](https://www.usta.com/en/home/improve/tips-and-instruction/national/improve-your-tennis-game--get-your-forehand-flowing.html), [servizio](https://www.usta.com/en/home/improve/tips-and-instruction/national/learning-the-basics--serve.html), [volée](https://www.usta.com/en/home/improve/tips-and-instruction/national/learning-the-basics--volleys.html) · [Elliott, Biomechanics and tennis](https://pmc.ncbi.nlm.nih.gov/articles/PMC2577481/) · [Componenti di terzi](https://github.com/leocity/coach-video-lite/releases/latest/download/NOTICE.txt)

Le fonti forniscono il contesto tecnico. Le animazioni e le soglie dell’app non hanno una certificazione federale o una validazione biomeccanica indipendente.
