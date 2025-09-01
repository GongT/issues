# issue

Wrong:
```
# tsc -b @scoped/package/src
error TS5083: Cannot read file 'scoped/package/src'.
```

Correct:
```
# tsc -b xxx@yyy/package/src
error TS18003: No inputs were found in config file '/tmp/issue/xxx@yyy/package/src/tsconfig.json'. Specified 'include' paths were '["**/*"]' and 'exclude' paths were '[]'.
``` 

Also Correct:
```
# cd @scoped
# tsc -b package/src
error TS18003: No inputs were found in config file '/tmp/issue/@scoped/package/src/tsconfig.json'. Specified 'include' paths were '["**/*"]' and 'exclude' paths were '[]'.
```

