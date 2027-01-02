"""No daemon or real database is used by these regression tests."""
import importlib.util
from pathlib import Path
import subprocess
import sys
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("labs_run", Path(__file__).resolve().parents[1] / "labs/run.py")
runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(runner)


class DatabaseScope(unittest.TestCase):
    def test_requires_opt_in(self):
        for args in (["--check"], ["db"], ["db", "--check"]):
            with patch.object(sys, "argv", ["run.py"] + args), patch.object(subprocess, "run") as call:
                with self.assertRaisesRegex(SystemExit, "--mysql"):
                    runner.main()
                call.assert_not_called()

    def test_creation_failure_cannot_drop_existing_data(self):
        with patch.object(subprocess, "run", side_effect=subprocess.CalledProcessError(1, "mysql")) as call:
            with self.assertRaises(subprocess.CalledProcessError):
                with runner.mysql_sandbox("mysql lab"):
                    self.fail("execution continued after database creation failed")
            self.assertEqual(call.call_count, 1)
            self.assertRegex(call.call_args.args[0][-1], r"^CREATE DATABASE vcsdn_lab_[0-9a-f]{32}$")

    def test_each_example_uses_and_cleans_only_its_own_schema(self):
        seen = set()
        for lab in runner.parse(runner.ROOT / "db.lab"):
            if lab["kind"] != "mysql":
                continue
            cmd = lab["cmd"] or runner.KIND["mysql"][1]
            with patch.object(subprocess, "run") as call:
                with self.assertRaises(TimeoutError):
                    with runner.mysql_sandbox(cmd) as (actual, name):
                        self.assertNotIn(name, seen)
                        seen.add(name)
                        self.assertNotRegex(actual, r"\blab\b")
                        self.assertIn(name, actual)
                        self.assertEqual(actual.replace(name, "lab"), cmd)
                        raise TimeoutError
                self.assertEqual([c.args[0][-1] for c in call.call_args_list],
                                 ["CREATE DATABASE " + name, "DROP DATABASE " + name])
        self.assertGreater(len(seen), 0)


if __name__ == "__main__":
    unittest.main()
