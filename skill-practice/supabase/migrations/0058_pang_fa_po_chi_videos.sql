-- Popola i due video delle forme individuali (Pang Fa 1 Lu e Pang Fa 2 Lu,
-- gia' caricati in 0020) sulla scheda del combattimento preordinato
-- Pang Fa Po Chi 1 Tao (2° Chieh Shaolin), in attesa del video del
-- combattimento a coppia.

UPDATE skills SET
  video_url             = 'https://www.youtube.com/watch?v=jTKTapNFnIY',
  video_label           = 'Pang Fa 1 Lu',
  secondary_video_url   = 'https://www.youtube.com/watch?v=uJMqfPAjCY0',
  secondary_video_label = 'Pang Fa 2 Lu'
WHERE name = 'Pang Fa Po Chi 1 Tao' AND discipline = 'shaolin';
