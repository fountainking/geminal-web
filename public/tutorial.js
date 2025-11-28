// Terminal Tutorial System for Geminal Web
// Teaches basic Unix/Linux commands interactively

class TerminalTutorial {
  constructor(term) {
    this.term = term;
    this.currentLesson = 0;
    this.currentPath = '/home/student';
    this.completedLessons = new Set();

    // Get lesson panel elements
    this.lessonPanel = document.getElementById('lesson-panel');
    this.lessonContent = document.getElementById('lesson-content');

    // Simulated file system
    this.fileSystem = {
      '/': {
        type: 'dir',
        contents: ['home', 'etc', 'usr']
      },
      '/home': {
        type: 'dir',
        contents: ['student']
      },
      '/home/student': {
        type: 'dir',
        contents: ['welcome.txt', 'documents', 'projects']
      },
      '/home/student/welcome.txt': {
        type: 'file',
        content: 'Welcome to Terminal Tutorial!\nYou\'re doing great! Keep learning.'
      },
      '/home/student/documents': {
        type: 'dir',
        contents: ['notes.txt', 'homework']
      },
      '/home/student/documents/notes.txt': {
        type: 'file',
        content: 'Terminal commands are powerful!\nPractice makes perfect.'
      },
      '/home/student/documents/homework': {
        type: 'dir',
        contents: []
      },
      '/home/student/projects': {
        type: 'dir',
        contents: ['website', 'script.sh']
      },
      '/home/student/projects/website': {
        type: 'dir',
        contents: ['index.html']
      },
      '/home/student/projects/website/index.html': {
        type: 'file',
        content: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>My Website</h1>\n  </body>\n</html>'
      },
      '/home/student/projects/script.sh': {
        type: 'file',
        content: '#!/bin/bash\necho "Hello from a shell script!"'
      },
      '/etc': {
        type: 'dir',
        contents: ['hosts', 'config']
      },
      '/usr': {
        type: 'dir',
        contents: ['bin', 'local']
      }
    };

    // Tutorial lessons
    this.lessons = [
      {
        id: 'welcome',
        title: 'Welcome to Terminal!',
        intro: [
          '\x1b[1;33m🌟 Welcome to the Terminal Tutorial! 🌟\x1b[0m',
          '',
          'This is your command line - a powerful way to control your computer.',
          'Don\'t worry if you\'re new to this. We\'ll learn together!',
          '',
          'Type \x1b[1;36mstart\x1b[0m when you\'re ready to begin.',
          'Type \x1b[1;36mhelp\x1b[0m anytime for hints.',
          'Type \x1b[1;36mskip\x1b[0m to jump to the next lesson.'
        ],
        command: 'start',
        validate: (cmd) => cmd.trim() === 'start',
        hints: ['Type: start', 'Just type the word "start" and press Enter'],
        success: [
          '\x1b[1;32m✓ Perfect! Let\'s begin!\x1b[0m',
          ''
        ]
      },
      {
        id: 'pwd',
        title: 'Lesson 1: Where Am I? (pwd)',
        intro: [
          '\x1b[1;33m📍 Lesson 1: Finding Your Location\x1b[0m',
          '',
          'The first thing to learn is: where am I?',
          'The command \x1b[1;36mpwd\x1b[0m stands for "Print Working Directory".',
          'It shows you which folder (directory) you\'re currently in.',
          '',
          'Try it now! Type: \x1b[1;36mpwd\x1b[0m'
        ],
        command: 'pwd',
        validate: (cmd) => cmd.trim() === 'pwd',
        hints: ['Type: pwd', 'pwd = Print Working Directory'],
        success: [
          '\x1b[1;32m✓ Excellent!\x1b[0m',
          'You\'re currently in: \x1b[1;36m/home/student\x1b[0m',
          'This is your home folder - like "My Documents" on Windows.',
          ''
        ]
      },
      {
        id: 'ls',
        title: 'Lesson 2: What\'s Here? (ls)',
        intro: [
          '\x1b[1;33m📂 Lesson 2: Listing Files\x1b[0m',
          '',
          'Now let\'s see what\'s in this folder!',
          'The command \x1b[1;36mls\x1b[0m stands for "list".',
          'It shows all the files and folders in your current location.',
          '',
          'Try it! Type: \x1b[1;36mls\x1b[0m'
        ],
        command: 'ls',
        validate: (cmd) => cmd.trim() === 'ls' || cmd.trim() === 'ls -l' || cmd.trim() === 'ls -a',
        hints: ['Type: ls', 'Just type ls (lowercase L and S)'],
        success: [
          '\x1b[1;32m✓ Great job!\x1b[0m',
          'That\'s what the \x1b[1;36mls\x1b[0m command shows - all your files and folders!',
          'Folders appear in blue/cyan color.',
          ''
        ]
      },
      {
        id: 'cat',
        title: 'Lesson 3: Reading Files (cat)',
        intro: [
          '\x1b[1;33m📄 Lesson 3: Reading File Contents\x1b[0m',
          '',
          'Let\'s read that welcome.txt file!',
          'The command \x1b[1;36mcat\x1b[0m shows the contents of a file.',
          '(It\'s short for "concatenate", but we use it to read files.)',
          '',
          'Try it! Type: \x1b[1;36mcat welcome.txt\x1b[0m'
        ],
        command: 'cat welcome.txt',
        validate: (cmd) => cmd.trim() === 'cat welcome.txt',
        hints: ['Type: cat welcome.txt', 'Don\'t forget the space between cat and welcome.txt'],
        success: [
          '\x1b[1;32m✓ Awesome!\x1b[0m',
          'You just read a file using the terminal!',
          ''
        ]
      },
      {
        id: 'cd',
        title: 'Lesson 4: Moving Around (cd)',
        intro: [
          '\x1b[1;33m🚶 Lesson 4: Changing Directories\x1b[0m',
          '',
          'Time to move around! Let\'s go into the documents folder.',
          'The command \x1b[1;36mcd\x1b[0m stands for "change directory".',
          'It\'s like double-clicking a folder to open it.',
          '',
          'Try it! Type: \x1b[1;36mcd documents\x1b[0m'
        ],
        command: 'cd documents',
        validate: (cmd) => cmd.trim() === 'cd documents',
        hints: ['Type: cd documents', 'Make sure to type it exactly: cd documents'],
        success: [
          '\x1b[1;32m✓ You did it!\x1b[0m',
          'Notice: \x1b[1;36mcd\x1b[0m doesn\'t print anything - that\'s normal!',
          'When a command succeeds silently, that\'s good news.',
          'You\'re now inside the documents folder.',
          ''
        ]
      },
      {
        id: 'cd-back',
        title: 'Lesson 5: Going Back (cd ..)',
        intro: [
          '\x1b[1;33m↩️  Lesson 5: Going Back Up\x1b[0m',
          '',
          'To go back to the parent folder, use a special shortcut.',
          'Two dots \x1b[1;36m..\x1b[0m means "parent directory".',
          'So \x1b[1;36mcd ..\x1b[0m takes you back up one level.',
          '',
          'Try it! Type: \x1b[1;36mcd ..\x1b[0m'
        ],
        command: 'cd ..',
        validate: (cmd) => cmd.trim() === 'cd ..' || cmd.trim() === 'cd..',
        hints: ['Type: cd ..', 'Two dots with a space after cd'],
        success: [
          '\x1b[1;32m✓ Perfect!\x1b[0m',
          'You\'re back in your home folder.',
          ''
        ]
      },
      {
        id: 'mkdir',
        title: 'Lesson 6: Creating Folders (mkdir)',
        intro: [
          '\x1b[1;33m📁 Lesson 6: Making New Folders\x1b[0m',
          '',
          'Let\'s create a new folder!',
          'The command \x1b[1;36mmkdir\x1b[0m stands for "make directory".',
          'You can create a folder by typing: mkdir foldername',
          '',
          'Try it! Type: \x1b[1;36mmkdir practice\x1b[0m'
        ],
        command: 'mkdir practice',
        validate: (cmd) => cmd.trim() === 'mkdir practice',
        hints: ['Type: mkdir practice', 'mkdir = make directory'],
        success: [
          '\x1b[1;32m✓ Excellent!\x1b[0m',
          'Like \x1b[1;36mcd\x1b[0m, \x1b[1;36mmkdir\x1b[0m is silent when it works!',
          'You created a new folder called "practice".',
          'Try running \x1b[1;36mls\x1b[0m to see it in your list.',
          ''
        ]
      },
      {
        id: 'echo',
        title: 'Lesson 7: Printing Text (echo)',
        intro: [
          '\x1b[1;33m💬 Lesson 7: Echo Command\x1b[0m',
          '',
          'The \x1b[1;36mecho\x1b[0m command prints text to the screen.',
          'It\'s useful for displaying messages or creating files.',
          '',
          'Try it! Type: \x1b[1;36mecho Hello Terminal!\x1b[0m'
        ],
        command: 'echo Hello Terminal!',
        validate: (cmd) => cmd.trim().startsWith('echo') && cmd.includes('Hello'),
        hints: ['Type: echo Hello Terminal!', 'echo prints whatever you type after it'],
        success: [
          '\x1b[1;32m✓ Nice!\x1b[0m',
          'The echo command repeated your text back to you!',
          ''
        ]
      },
      {
        id: 'clear',
        title: 'Lesson 8: Clearing the Screen (clear)',
        intro: [
          '\x1b[1;33m🧹 Lesson 8: Clean Your Screen\x1b[0m',
          '',
          'Sometimes your terminal gets cluttered.',
          'The \x1b[1;36mclear\x1b[0m command clears everything and gives you a fresh screen.',
          '(Don\'t worry - it doesn\'t delete anything!)',
          '',
          'Try it! Type: \x1b[1;36mclear\x1b[0m'
        ],
        command: 'clear',
        validate: (cmd) => cmd.trim() === 'clear',
        hints: ['Type: clear', 'This will clear your screen'],
        success: [
          '\x1b[1;32m✓ Screen cleared!\x1b[0m',
          ''
        ]
      },
      {
        id: 'completion',
        title: 'Tutorial Complete!',
        intro: [
          '\x1b[1;33m🎉 Congratulations! 🎉\x1b[0m',
          '',
          'You\'ve learned the essential terminal commands:',
          '  \x1b[1;36mpwd\x1b[0m    - See where you are',
          '  \x1b[1;36mls\x1b[0m     - List files and folders',
          '  \x1b[1;36mcat\x1b[0m    - Read file contents',
          '  \x1b[1;36mcd\x1b[0m     - Change directory',
          '  \x1b[1;36mcd ..\x1b[0m  - Go back up',
          '  \x1b[1;36mmkdir\x1b[0m  - Create a folder',
          '  \x1b[1;36mecho\x1b[0m   - Print text',
          '  \x1b[1;36mclear\x1b[0m  - Clear the screen',
          '',
          'You can now explore on your own!',
          'Type \x1b[1;36mrestart\x1b[0m to do the tutorial again.',
          'Type \x1b[1;36mexit\x1b[0m to return to normal demo mode.',
          ''
        ],
        command: null,
        validate: () => true,
        hints: [],
        success: []
      }
    ];
  }

  start() {
    this.currentLesson = 0;
    this.completedLessons.clear();
    this.currentPath = '/home/student';

    // Show the lesson panel
    this.lessonPanel.classList.remove('hidden');

    this.showLesson();
  }

  showLesson() {
    const lesson = this.lessons[this.currentLesson];

    // Convert lesson intro to HTML and display in lesson panel
    const htmlContent = this.convertToHTML(lesson.intro, lesson.title);
    this.lessonContent.innerHTML = htmlContent;
  }

  // Convert ANSI terminal text to HTML
  convertToHTML(lines, title) {
    let html = '';
    if (title) {
      html += `<h2>${this.stripANSI(title)}</h2>`;
    }

    lines.forEach(line => {
      // Convert ANSI codes to HTML
      let htmlLine = line
        // Bold yellow
        .replace(/\x1b\[1;33m([^\x1b]*)\x1b\[0m/g, '<span style="color: #FFBF00; font-weight: bold;">$1</span>')
        // Bold green
        .replace(/\x1b\[1;32m([^\x1b]*)\x1b\[0m/g, '<span style="color: #00ff00; font-weight: bold;">$1</span>')
        // Bold cyan (code)
        .replace(/\x1b\[1;36m([^\x1b]*)\x1b\[0m/g, '<code>$1</code>')
        // Yellow
        .replace(/\x1b\[33m([^\x1b]*)\x1b\[0m/g, '<span style="color: #ffaa00;">$1</span>')
        // Remove any remaining ANSI codes
        .replace(/\x1b\[[0-9;]*m/g, '');

      html += `<p>${htmlLine || '&nbsp;'}</p>`;
    });

    return html;
  }

  // Strip ANSI escape codes
  stripANSI(text) {
    return text.replace(/\x1b\[[0-9;]*m/g, '');
  }

  handleCommand(cmd) {
    const lesson = this.lessons[this.currentLesson];

    // Special commands
    if (cmd.trim() === 'help') {
      this.showHint();
      return true;
    }

    if (cmd.trim() === 'skip') {
      this.nextLesson();
      return true;
    }

    if (cmd.trim() === 'restart') {
      this.start();
      return true;
    }

    if (cmd.trim() === 'exit') {
      // Hide the lesson panel
      this.lessonPanel.classList.add('hidden');

      this.term.writeln('');
      this.term.writeln('\x1b[1;33mExiting tutorial mode...\x1b[0m');
      this.term.writeln('Type \x1b[1;36mhelp\x1b[0m to see available demo commands.');
      this.term.writeln('');
      return 'exit';
    }

    // Handle lesson-specific commands
    if (lesson.id === 'completion') {
      return this.handleFreeMode(cmd);
    }

    // Validate the command for current lesson
    if (lesson.validate(cmd)) {
      // Execute the command and show realistic output in terminal
      const output = this.executeCommand(cmd);

      // Show the actual command output (what they'd see in a real terminal)
      if (output) {
        this.term.writeln(output);
      }

      // Update lesson panel with success message
      if (lesson.success.length > 0) {
        const currentContent = this.lessonContent.innerHTML;
        const successHTML = this.convertToHTML(lesson.success);
        this.lessonContent.innerHTML = currentContent + '<hr style="border: 1px solid rgba(255, 191, 0, 0.2); margin: 15px 0;">' + successHTML;
      }

      // Mark as completed and move to next
      this.completedLessons.add(lesson.id);

      setTimeout(() => {
        this.nextLesson();
      }, 1500);

      return true;
    } else {
      // Wrong command - give feedback in lesson panel
      const hintHTML = '<p><span style="color: #ffaa00;">That\'s not quite right. Type <code>help</code> for a hint!</span></p>';
      this.lessonContent.innerHTML += hintHTML;
      return true;
    }
  }

  executeCommand(cmd) {
    const parts = cmd.trim().split(/\s+/);
    const command = parts[0];
    const args = parts.slice(1);
    let output = '';

    switch (command) {
      case 'start':
        return null; // No output for start command

      case 'pwd':
        return this.currentPath;

      case 'ls':
        return this.cmdLs(args);

      case 'cd':
        return this.cmdCd(args);

      case 'cat':
        return this.cmdCat(args);

      case 'mkdir':
        return this.cmdMkdir(args);

      case 'echo':
        return parts.slice(1).join(' ');

      case 'clear':
        this.term.clear();
        return null;

      default:
        return null;
    }
  }

  cmdLs(args) {
    const dir = this.fileSystem[this.currentPath];
    if (dir && dir.type === 'dir') {
      const lines = [];
      dir.contents.forEach(item => {
        const fullPath = `${this.currentPath}/${item}`.replace('//', '/');
        const itemObj = this.fileSystem[fullPath];
        if (itemObj && itemObj.type === 'dir') {
          lines.push(`\x1b[1;36m${item}\x1b[0m`);
        } else {
          lines.push(item);
        }
      });
      return lines.join('\n');
    }
    return '';
  }

  cmdCd(args) {
    if (args.length === 0) {
      this.currentPath = '/home/student';
      return null; // cd with no args produces no output
    }

    const target = args[0];

    if (target === '..') {
      // Go up one directory
      const parts = this.currentPath.split('/').filter(p => p);
      if (parts.length > 0) {
        parts.pop();
        this.currentPath = '/' + parts.join('/');
        if (this.currentPath === '/') this.currentPath = '/';
      }
      return null; // cd produces no output on success
    } else if (target === '/') {
      this.currentPath = '/';
      return null;
    } else {
      // Try to cd into a subdirectory
      const newPath = `${this.currentPath}/${target}`.replace('//', '/');
      if (this.fileSystem[newPath] && this.fileSystem[newPath].type === 'dir') {
        this.currentPath = newPath;
        return null; // cd produces no output on success
      } else {
        return `cd: ${target}: No such directory`;
      }
    }
  }

  cmdCat(args) {
    if (args.length === 0) {
      return 'cat: missing file name';
    }

    const filename = args[0];
    const filePath = `${this.currentPath}/${filename}`.replace('//', '/');
    const file = this.fileSystem[filePath];

    if (file && file.type === 'file') {
      return file.content;
    } else {
      return `cat: ${filename}: No such file`;
    }
  }

  cmdMkdir(args) {
    if (args.length === 0) {
      return 'mkdir: missing directory name';
    }

    const dirname = args[0];
    const newPath = `${this.currentPath}/${dirname}`.replace('//', '/');

    // Add to file system
    this.fileSystem[newPath] = {
      type: 'dir',
      contents: []
    };

    // Add to parent directory's contents
    const parentDir = this.fileSystem[this.currentPath];
    if (parentDir && !parentDir.contents.includes(dirname)) {
      parentDir.contents.push(dirname);
    }

    return null; // mkdir produces no output on success
  }

  showHint() {
    const lesson = this.lessons[this.currentLesson];
    if (lesson.hints.length > 0) {
      const hintHTML = `<p><span style="color: #FFBF00; font-weight: bold;">💡 Hint:</span> ${lesson.hints[0]}</p>`;
      this.lessonContent.innerHTML += hintHTML;
    }
  }

  nextLesson() {
    if (this.currentLesson < this.lessons.length - 1) {
      this.currentLesson++;
      this.showLesson();
    }
  }

  handleFreeMode(cmd) {
    // After tutorial completion, handle commands freely
    this.executeCommand(cmd);
    return true;
  }

  getPrompt() {
    const lesson = this.lessons[this.currentLesson];
    if (lesson.id === 'completion') {
      // Show directory in prompt for free mode
      const shortPath = this.currentPath.replace('/home/student', '~');
      return `student@tutorial:${shortPath}$ `;
    }
    return 'tutorial> ';
  }
}

// Export for use in app.js
window.TerminalTutorial = TerminalTutorial;
