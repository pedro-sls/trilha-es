/**
 * Python side of the harness. Results travel as return values, never through the
 * student's output, so printing look-alike text cannot pass a test.
 */
export const HARNESS_SOURCE = String.raw`
import builtins
import io
import json
import os
import sys
import tempfile
import traceback

# Bridges to JavaScript, which could reach the page's data or, in Node, the machine.
BLOCKED_PACKAGES = {"js", "pyodide_js", "pyodide", "_pyodide", "_pyodide_core"}
STUDENT_FILE = "<seu código>"
MAX_OUTPUT = 10_000
MAX_MESSAGE = 300


def block_javascript():
    """Hardening, not a sandbox: exercises still need to be reviewed."""
    sys.meta_path[:] = [
        finder
        for finder in sys.meta_path
        if type(finder).__module__.partition(".")[0] not in BLOCKED_PACKAGES
    ]
    loaded = [name for name in sys.modules if name.partition(".")[0] in BLOCKED_PACKAGES]
    for name in BLOCKED_PACKAGES.union(loaded):
        sys.modules[name] = None


class OutputLimit(BaseException):
    """Not an Exception, so that the student's handlers do not swallow it."""


class LimitedOutput(io.StringIO):
    def write(self, text):
        room = MAX_OUTPUT - self.tell()
        if len(text) > room:
            super().write(text[:room])
            raise OutputLimit()
        return super().write(text)


def read_input(prompt=""):
    """Like input(), without echoing the prompt into the compared output."""
    line = sys.stdin.readline()
    if not line:
        raise EOFError()
    return line.rstrip("\n")


def quoted(error, attribute="name"):
    value = getattr(error, attribute, None)
    return f"\u0060{value}\u0060" if value else "usado"


def describe(error):
    text = str(error)[:MAX_MESSAGE]
    if isinstance(error, OutputLimit):
        return "Seu programa imprimiu texto demais. Há um laço que nunca termina?"
    if isinstance(error, TabError):
        return "A indentação mistura tabulações e espaços. Use só espaços."
    if isinstance(error, IndentationError):
        return "Erro de indentação: confira os espaços no começo da linha."
    if isinstance(error, SyntaxError):
        return "Erro de sintaxe: confira parênteses, aspas e dois-pontos."
    if isinstance(error, UnboundLocalError):
        return f"A variável {quoted(error)} foi usada antes de receber um valor."
    if isinstance(error, NameError):
        return f"O nome {quoted(error)} não foi definido. Confira a grafia."
    if isinstance(error, ZeroDivisionError):
        return "Divisão por zero."
    if isinstance(error, IndexError):
        return "Índice fora do intervalo: essa posição não existe."
    if isinstance(error, KeyError):
        return f"A chave {text} não existe no dicionário."
    if isinstance(error, AttributeError):
        return f"Esse valor não tem o atributo ou método {quoted(error)}."
    if isinstance(error, ModuleNotFoundError):
        return f"O módulo {quoted(error)} não está disponível aqui."
    if isinstance(error, EOFError):
        return "Seu programa chamou input() mais vezes do que há entradas."
    if isinstance(error, RecursionError):
        return "Recursão sem fim: confira a condição de parada."
    if isinstance(error, MemoryError):
        return "Seu programa usou memória demais."
    if isinstance(error, TypeError):
        return f"Operação com tipo incompatível ({text})."
    if isinstance(error, ValueError):
        return f"Valor inválido ({text})."
    return f"Erro {type(error).__name__}: {text}".rstrip(": ")


def student_line(error):
    if isinstance(error, SyntaxError) and error.filename == STUDENT_FILE:
        return error.lineno
    lines = [
        line
        for frame, line in traceback.walk_tb(error.__traceback__)
        if frame.f_code.co_filename == STUDENT_FILE
    ]
    return lines[-1] if lines else None


def explain(error):
    line = student_line(error)
    message = describe(error)
    return f"Linha {line}: {message}" if line else message


def check(assertion, namespace):
    """Returns why the assertion failed, or None."""
    try:
        exec(compile(assertion, "<teste>", "exec"), namespace)
    except AssertionError as error:
        return str(error)[:MAX_MESSAGE] or "O resultado não é o esperado."
    except NameError as error:
        return f"Seu código precisa definir {quoted(error)}."
    except BaseException as error:
        return describe(error)
    return None


def execute(source, stdin, assertion):
    """Runs the program in a clean namespace and an empty working directory."""
    saved_builtins = builtins.__dict__.copy()
    saved_modules = set(sys.modules)
    saved_path = list(sys.path)
    saved_streams = sys.stdin, sys.stdout, sys.stderr
    saved_directory = os.getcwd()
    output = LimitedOutput()
    error = failure = None
    with tempfile.TemporaryDirectory() as directory:
        try:
            os.chdir(directory)
            sys.path.insert(0, directory)
            sys.stdin = io.StringIO("".join(f"{line}\n" for line in stdin))
            sys.stdout = output
            sys.stderr = io.StringIO()
            builtins.input = read_input
            namespace = {"__name__": "__main__"}
            try:
                exec(compile(source, STUDENT_FILE, "exec"), namespace)
            except SystemExit:
                pass
            printed = output.getvalue()
            if assertion is not None:
                failure = check(assertion, namespace)
        except BaseException as raised:
            printed = output.getvalue()
            error = explain(raised)
        finally:
            sys.stdin, sys.stdout, sys.stderr = saved_streams
            # Restored first: the lines below need the names the student may have broken.
            builtins.__dict__.update(saved_builtins)
            for name in builtins.__dict__.keys() - saved_builtins.keys():
                del builtins.__dict__[name]
            for name in set(sys.modules) - saved_modules:
                del sys.modules[name]
            sys.path[:] = saved_path
            sys.path_importer_cache.pop(directory, None)
            os.chdir(saved_directory)
    return json.dumps({"output": printed, "error": error, "failure": failure})


block_javascript()
`;
